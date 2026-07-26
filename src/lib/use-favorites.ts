"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";

const KEY = "dreamup-favorites";
const EVENT = "dreamup-favorites";

function subscribe(listener: () => void) {
  window.addEventListener(EVENT, listener);
  window.addEventListener("storage", listener);
  return () => {
    window.removeEventListener(EVENT, listener);
    window.removeEventListener("storage", listener);
  };
}

function getSnapshot() {
  try {
    return localStorage.getItem(KEY) || "[]";
  } catch {
    return "[]";
  }
}

/**
 * Fuente única de la selección guardada. Devuelve la cadena cruda del snapshot
 * para que `useSyncExternalStore` compare por identidad sin recrear el array.
 */
export function useFavorites() {
  const raw = useSyncExternalStore(subscribe, getSnapshot, () => "[]");

  const ids = useMemo(() => {
    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? (parsed as string[]) : [];
    } catch {
      return [];
    }
  }, [raw]);

  const toggle = useCallback((id: string) => {
    const current = (() => {
      try {
        const parsed = JSON.parse(getSnapshot());
        return Array.isArray(parsed) ? (parsed as string[]) : [];
      } catch {
        return [];
      }
    })();
    const next = current.includes(id) ? current.filter((item) => item !== id) : [...current, id];
    localStorage.setItem(KEY, JSON.stringify(next));
    window.dispatchEvent(new Event(EVENT));
    return next.includes(id);
  }, []);

  return { ids, toggle, has: (id: string) => ids.includes(id) };
}
