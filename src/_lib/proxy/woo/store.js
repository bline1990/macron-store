import "server-only";
import { wooFetch } from "@/_lib/woo/fetchWoo";

export function wooStoreFetch(path, fetchOptions = {}) {
  return wooFetch(path, { auth: "none", ...fetchOptions });
}
