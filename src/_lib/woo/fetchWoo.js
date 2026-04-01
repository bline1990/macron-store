import "server-only";

const BASE = (process.env.WOO_BASE_URL || "").replace(/\/$/, "");
const DEFAULT_TIMEOUT_MS = Number(process.env.WOO_TIMEOUT_MS || 12000);
const DEFAULT_RETRIES = Number(process.env.WOO_RETRIES || 2);

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

export class WooFetchError extends Error {
  constructor(message, { status, url, body, code } = {}) {
    super(message);
    this.name = "WooFetchError";
    this.status = status;
    this.url = url;
    this.body = body;
    this.code = code;
  }
}

function withWooKeys(url) {
  const ck = process.env.WOO_CONSUMER_KEY;
  const cs = process.env.WOO_CONSUMER_SECRET;
  if (!ck || !cs) return url;

  const u = new URL(url);
  if (!u.searchParams.get("consumer_key"))
    u.searchParams.set("consumer_key", ck);
  if (!u.searchParams.get("consumer_secret"))
    u.searchParams.set("consumer_secret", cs);
  return u.toString();
}

/**
 * Jedini fetch wrapper:
 * - auth:"basic" => query keys (najstabilnije za WP hosting)
 * - auth:"none"  => bez keyeva
 */
export async function wooFetch(
  path,
  {
    method = "GET",
    headers,
    body,
    cache = "force-cache",
    next,
    timeoutMs = DEFAULT_TIMEOUT_MS,
    retries = DEFAULT_RETRIES,
    retryDelayMs = 350,
    auth = "none", // "none" | "basic"
  } = {},
) {
  if (!BASE) throw new Error("Missing env: WOO_BASE_URL");

  let url = path.startsWith("http") ? path : `${BASE}${path}`;
  if (auth === "basic") url = withWooKeys(url);

  let attempt = 0;
  let lastErr = null;

  while (attempt <= retries) {
    const controller = new AbortController();
    const t = setTimeout(() => controller.abort(), timeoutMs);

    try {
      const res = await fetch(url, {
        method,
        headers: {
          Accept: "application/json",
          ...(body ? { "Content-Type": "application/json" } : {}),
          ...(headers || {}),
        },
        body: body
          ? typeof body === "string"
            ? body
            : JSON.stringify(body)
          : undefined,
        signal: controller.signal,
        cache,
        next,
      });

      clearTimeout(t);

      const text = await res.text();
      let json = null;
      try {
        json = text ? JSON.parse(text) : null;
      } catch {
        // ignore
      }

      if (!res.ok) {
        const shouldRetry = res.status === 429 || res.status >= 500;
        const err = new WooFetchError(`Woo request failed (${res.status})`, {
          status: res.status,
          url,
          body: json ?? text,
        });

        if (shouldRetry && attempt < retries) {
          lastErr = err;
          await sleep(retryDelayMs * (attempt + 1));
          attempt++;
          continue;
        }
        throw err;
      }

      return json ?? text;
    } catch (e) {
      clearTimeout(t);

      const isAbort = e?.name === "AbortError";
      const err = isAbort
        ? new WooFetchError("Woo request timeout", {
            status: 408,
            url,
            code: "TIMEOUT",
          })
        : e;

      const shouldRetry =
        attempt < retries &&
        (isAbort ||
          err?.code === "ECONNRESET" ||
          err?.code === "ENOTFOUND" ||
          err?.code === "EAI_AGAIN" ||
          err?.name === "WooFetchError");

      if (shouldRetry) {
        lastErr = err;
        await sleep(retryDelayMs * (attempt + 1));
        attempt++;
        continue;
      }

      throw err;
    }
  }

  throw lastErr || new WooFetchError("Woo fetch failed", { url });
}
