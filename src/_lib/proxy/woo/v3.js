import "server-only";
import { wooFetch } from "@/_lib/woo/fetchWoo";

export function wooV3Fetch(
  path,
  {
    method = "GET",
    query = {},
    body,
    cache = "force-cache",
    next,
    timeoutMs,
    retries,
    retryDelayMs,
  } = {},
) {
  const qs = new URLSearchParams();
  Object.entries(query || {}).forEach(([k, v]) => {
    if (v === undefined || v === null || v === "") return;
    qs.set(k, String(v));
  });

  const suffix = qs.toString() ? `?${qs.toString()}` : "";
  const url = `/wp-json/wc/v3${path}${suffix}`;

  if (process.env.NODE_ENV !== "production") {
    console.log("WOO_V3_URL:", url);
    console.log("WOO_V3_QUERY:", Object.fromEntries(qs.entries()));
  }

  return wooFetch(url, {
    method,
    body,
    cache,
    next,
    timeoutMs,
    retries,
    retryDelayMs,
    auth: "basic",
  });
}
