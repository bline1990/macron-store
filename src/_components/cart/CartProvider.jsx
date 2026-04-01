"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
} from "react";

const CartContext = createContext(null);
const STORAGE_KEY = "fundus_cart_v3";
const GF_STORAGE_KEY = "fundus_gf_cart_v1";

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

// ✅ helper: izvuci cents iz raznih inputa
function toCents(line) {
  // ✅ ako je price_cents "0" ili 0, tretiraj kao missing
  const pc = line?.price_cents;
  if (pc != null && String(pc) !== "0") return String(pc);

  if (line?.prices?.price != null && String(line.prices.price) !== "0") {
    return String(line.prices.price);
  }

  const p = Number(line?.price);
  if (!Number.isFinite(p)) return "0";

  if (p >= 1000) return String(Math.round(p));
  return String(Math.round(p * 100));
}

// ✅ helper: uzmi image (string ili woo image object)
function normalizeImage(image) {
  if (image && typeof image === "object") return image; // {src, thumbnail...} ok
  if (typeof image === "string" && image.trim()) return image;
  return "/placeholder-product1.jpg";
}

// ✅ jedinstveni key (productId|size) ili slug fallback
function makeLineKey({ productId, slug, size }) {
  const base = productId || slug || "unknown";
  return `${base}|${size || "no-size"}`;
}

// ✅ migracija starih itema (koji imaju price u EUR) u cents
function migrateItem(old) {
  const migrated = { ...old };

  if (migrated.price_cents == null) {
    // stari shape: price je EUR broj (tvoj stari kod)
    const p = Number(migrated.price);
    const cents = Number.isFinite(p) ? Math.round(p * 100) : 0;
    migrated.price_cents = String(cents);
  }

  // držimo i dalje price (EUR) optional, ali računamo iz cents
  migrated.image = normalizeImage(migrated.image);

  return migrated;
}

function reducer(state, action) {
  switch (action.type) {
    case "HYDRATE": {
      const items = (action.payload || []).map(migrateItem);
      return { ...state, items, hydrated: true };
    }

    case "ADD_ITEM": {
      console.log("ADD_ITEM payload:", action.payload);

      const line = action.payload || {};
      const key = makeLineKey(line);

      const next = [...state.items];
      const idx = next.findIndex((x) => x.key === key);

      const incomingQty = clampQty(line.qty || 1);
      const incomingCents = toCents(line);

      if (idx >= 0) {
        // ✅ update qty, a cijenu osvježi ako je došla nova
        next[idx] = {
          ...next[idx],
          qty: clampQty((next[idx].qty || 0) + incomingQty),
          price_cents: incomingCents || next[idx].price_cents,
          name: line.name || next[idx].name,
          slug: line.slug || next[idx].slug,
          image: normalizeImage(line.image ?? next[idx].image),
          size: line.size ?? next[idx].size,
        };
      } else {
        next.push({
          key,
          productId: line.productId ?? line.id ?? null,
          slug: line.slug,
          name: line.name,
          price_cents: incomingCents,
          currency: line.currency || line?.prices?.currency_code || "EUR",
          image: normalizeImage(line.image),
          size: line.size || "",
          qty: incomingQty,
        });
      }

      return { ...state, items: next };
    }

    case "UPDATE_QTY": {
      const { key, qty } = action.payload;
      const next = state.items
        .map((x) => (x.key === key ? { ...x, qty: clampQty(qty) } : x))
        .filter((x) => x.qty > 0);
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

export function CartProvider({ children }) {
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

    // ✅ subtotal iz cents
    const subtotal = state.items.reduce((sum, x) => {
      const cents = Number(x.price_cents || 0) || 0;
      return sum + (cents / 100) * (x.qty || 0);
    }, 0);

    return {
      items: state.items,
      hydrated: state.hydrated,
      count,
      subtotal,

      addItem: (line) => dispatch({ type: "ADD_ITEM", payload: line }),
      updateQty: (key, qty) =>
        dispatch({ type: "UPDATE_QTY", payload: { key, qty } }),
      removeItem: (key) => dispatch({ type: "REMOVE_ITEM", payload: key }),
      clear: () => dispatch({ type: "CLEAR" }),
      clearCart: () => dispatch({ type: "CLEAR" }),
    };
  }, [state.items, state.hydrated]);

  return <CartContext.Provider value={api}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider />");
  return ctx;
}
