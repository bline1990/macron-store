"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
} from "react";

const GfCartContext = createContext(null);
const STORAGE_KEY = "fundus_gf_cart_v1";

function safeParse(json) {
  try {
    return JSON.parse(json);
  } catch {
    return null;
  }
}

function getInitialState() {
  return { items: [], hydrated: false };
}

function clampQty(qty) {
  const n = Number(qty);
  if (!Number.isFinite(n)) return 1;
  return Math.max(1, Math.min(99, Math.floor(n)));
}

function normalizeImage(image) {
  if (image && typeof image === "object") return image;
  if (typeof image === "string" && image.trim()) return image;
  return "/placeholder-product1.jpg";
}

function makeLineKey({ productId, slug, size }) {
  const base = productId || slug || "unknown";
  return ` ${base}|${size || "no-size"}`;
}

function toCentsFromWooProduct(product) {
  // Woo v3: product.price je "major units" string (npr "30.00")
  const p = Number(
    String(product?.price ?? product?.regular_price ?? "0").replace(",", "."),
  );
  if (!Number.isFinite(p) || p <= 0) return "0";
  return String(Math.round(p * 100));
}

function reducer(state, action) {
  switch (action.type) {
    case "HYDRATE": {
      const items = Array.isArray(action.payload) ? action.payload : [];
      return { ...state, items, hydrated: true };
    }

    case "ADD_ITEM": {
      const line = action.payload || {};
      const key = makeLineKey(line);

      const next = [...state.items];
      const idx = next.findIndex((x) => x.key === key);

      const incomingQty = clampQty(line.qty || 1);

      if (idx >= 0) {
        next[idx] = {
          ...next[idx],
          qty: clampQty((next[idx].qty || 0) + incomingQty),
          // refresh info ako dođe novo
          name: line.name || next[idx].name,
          slug: line.slug || next[idx].slug,
          image: normalizeImage(line.image ?? next[idx].image),
          price_cents: line.price_cents ?? next[idx].price_cents,
          size: line.size ?? next[idx].size,
        };
      } else {
        next.push({
          key,
          productId: line.productId ?? null,
          slug: line.slug || "",
          name: line.name || "",
          price_cents: String(line.price_cents ?? "0"),
          currency: line.currency || "EUR",
          image: normalizeImage(line.image),
          size: line.size || "",
          qty: incomingQty,
        });
      }

      return { ...state, items: next };
    }

    case "UPDATE_QTY": {
      const { key, qty } = action.payload || {};
      const next = state.items
        .map((x) => (x.key === key ? { ...x, qty: clampQty(qty) } : x))
        .filter((x) => (x.qty || 0) > 0);
      return { ...state, items: next };
    }

    case "REMOVE_ITEM": {
      const key = action.payload;
      return { ...state, items: state.items.filter((x) => x.key !== key) };
    }

    case "CLEAR": {
      return { ...state, items: [] };
    }

    default:
      return state;
  }
}

export function GfCartProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, getInitialState);

  useEffect(() => {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? safeParse(raw) : null;
    const items = Array.isArray(parsed?.items) ? parsed.items : [];
    dispatch({ type: "HYDRATE", payload: items });
  }, []);

  useEffect(() => {
    if (!state.hydrated) return;
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ items: state.items }),
      );
    } catch {}
  }, [state.items, state.hydrated]);

  const api = useMemo(() => {
    const count = state.items.reduce((sum, x) => sum + (x.qty || 0), 0);

    const subtotal = state.items.reduce((sum, x) => {
      const cents = Number(x.price_cents || 0) || 0;
      return sum + (cents / 100) * (x.qty || 0);
    }, 0);

    function addItem(line) {
      dispatch({ type: "ADD_ITEM", payload: line });
    }

    // ✅ helper: dodaj direktno iz Woo producta
    function addFromWooProduct(product, { size = "", qty = 1 } = {}) {
      if (!product?.id) return;

      addItem({
        productId: Number(product.id),
        slug: product?.slug || "",
        name: product?.name || "Product",
        price_cents: toCentsFromWooProduct(product),
        currency: "EUR",
        image: product?.images?.[0]?.src || "/placeholder-product1.jpg",
        size: String(size || ""),
        qty: clampQty(qty),
      });
    }

    return {
      items: state.items,
      hydrated: state.hydrated,
      count,
      subtotal,

      addItem,
      addFromWooProduct,

      updateQty: (key, qty) =>
        dispatch({ type: "UPDATE_QTY", payload: { key, qty } }),
      removeItem: (key) => dispatch({ type: "REMOVE_ITEM", payload: key }),
      clear: () => dispatch({ type: "CLEAR" }),
      clearCart: () => dispatch({ type: "CLEAR" }),
    };
  }, [state.items, state.hydrated]);

  return (
    <GfCartContext.Provider value={api}>{children}</GfCartContext.Provider>
  );
}

export function useGfCart() {
  const ctx = useContext(GfCartContext);
  if (!ctx) throw new Error("useGfCart must be used inside <GfCartProvider />");
  return ctx;
}
