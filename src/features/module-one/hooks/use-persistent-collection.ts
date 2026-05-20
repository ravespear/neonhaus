"use client";

import { useEffect, useState } from "react";

export function usePersistentCollection<T>(storageKey: string, initialItems: T[]) {
  const [items, setItems] = useState<T[]>(() => {
    if (typeof window === "undefined") {
      return initialItems;
    }

    const stored = window.localStorage.getItem(storageKey);

    if (!stored) {
      return initialItems;
    }

    try {
      return JSON.parse(stored) as T[];
    } catch {
      window.localStorage.removeItem(storageKey);
      return initialItems;
    }
  });

  useEffect(() => {
    window.localStorage.setItem(storageKey, JSON.stringify(items));
  }, [items, storageKey]);

  return [items, setItems] as const;
}
