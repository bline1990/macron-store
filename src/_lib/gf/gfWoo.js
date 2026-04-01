// src/_lib/gfWoo.js
import "server-only";

const GF_BASE = (process.env.WOO_GF_BASE_URL || "").replace(/\/$/, "");
const GF_CK = process.env.WOO_GF_CONSUMER_KEY;
const GF_CS = process.env.WOO_GF_CONSUMER_SECRET;

export function assertGfWooEnvs() {
  if (!GF_BASE || !GF_CK || !GF_CS) {
    throw new Error("Missing GF Woo envs (WOO_GF_BASE_URL / KEY / SECRET)");
  }
}

export async function gfWoo(path, { method = "GET", body } = {}) {
  assertGfWooEnvs();

  const u = new URL(`${GF_BASE}${path}`);
  u.searchParams.set("consumer_key", GF_CK);
  u.searchParams.set("consumer_secret", GF_CS);

  const res = await fetch(u.toString(), {
    method,
    headers: {
      Accept: "application/json",
      ...(body ? { "Content-Type": "application/json" } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
    cache: "no-store",
  });

  const text = await res.text();
  let json = null;
  try {
    json = text ? JSON.parse(text) : null;
  } catch {
    json = text;
  }

  if (!res.ok) return { ok: false, status: res.status, json };
  return { ok: true, json };
}

export function gfBaseUrl() {
  return GF_BASE;
}
