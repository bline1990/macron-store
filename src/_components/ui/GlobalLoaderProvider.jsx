"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import MacronLoader from "./MacronLoader";

const LoaderCtx = createContext(null);

export function GlobalLoaderProvider({ children }) {
  const [count, setCount] = useState(0);
  const [label, setLabel] = useState("Loading");

  const show = useCallback((nextLabel = "Loading") => {
    setLabel(nextLabel);
    setCount((c) => c + 1);
  }, []);

  const hide = useCallback(() => {
    setCount((c) => Math.max(0, c - 1));
  }, []);

  const set = useCallback((isOn, nextLabel = "Loading") => {
    setLabel(nextLabel);
    setCount(isOn ? 1 : 0);
  }, []);

  const value = useMemo(
    () => ({ show, hide, set, isLoading: count > 0 }),
    [show, hide, set, count],
  );

  return (
    <LoaderCtx.Provider value={value}>
      {children}

      {/* OVERLAY */}
      {count > 0 && <MacronLoader label={label} fullScreen />}
    </LoaderCtx.Provider>
  );
}

export function useGlobalLoader() {
  const ctx = useContext(LoaderCtx);
  if (!ctx) {
    throw new Error(
      "useGlobalLoader must be used inside <GlobalLoaderProvider />",
    );
  }
  return ctx;
}
