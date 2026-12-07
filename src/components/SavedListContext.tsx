"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";

const STORAGE_KEY = "tbf_saved_slugs_v1";

interface SavedListContextValue {
  savedSlugs: string[];
  hydrated: boolean;
  isSaved: (slug: string) => boolean;
  toggle: (slug: string, label?: string) => void;
  addMany: (slugs: string[]) => void;
  remove: (slug: string) => void;
  replaceAll: (slugs: string[]) => void;
  clear: () => void;
  notify: (msg: string) => void;
}

const SavedListContext = createContext<SavedListContextValue | null>(null);

export function SavedListProvider({ children }: { children: React.ReactNode }) {
  const [savedSlugs, setSavedSlugs] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setSavedSlugs(parsed.filter((x): x is string => typeof x === "string"));
        }
      }
    } catch {
      // ignore storage errors
    } finally {
      setHydrated(true);
    }
  }, []);

  const persist = useCallback((next: string[]) => {
    setSavedSlugs(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  }, []);

  const notify = useCallback((msg: string) => {
    setToast(msg);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(null), 2400);
    return () => window.clearTimeout(id);
  }, [toast]);

  const isSaved = useCallback(
    (slug: string) => savedSlugs.includes(slug),
    [savedSlugs]
  );

  const toggle = useCallback(
    (slug: string, label?: string) => {
      const exists = savedSlugs.includes(slug);
      const next = exists
        ? savedSlugs.filter((s) => s !== slug)
        : [...savedSlugs, slug];
      persist(next);
      notify(
        exists
          ? `Removido da sua lista${label ? `: ${label}` : ""}`
          : `Salvo na sua lista${label ? `: ${label}` : ""}`
      );
    },
    [savedSlugs, persist, notify]
  );

  const addMany = useCallback(
    (slugs: string[]) => {
      const set = new Set([...savedSlugs, ...slugs]);
      const next = Array.from(set);
      const added = next.length - savedSlugs.length;
      persist(next);
      notify(
        added > 0
          ? `${added} ${added === 1 ? "benefício adicionado" : "benefícios adicionados"} à sua lista`
          : "Todos esses benefícios já estavam na sua lista"
      );
    },
    [savedSlugs, persist, notify]
  );

  const remove = useCallback(
    (slug: string) => {
      persist(savedSlugs.filter((s) => s !== slug));
    },
    [savedSlugs, persist]
  );

  const replaceAll = useCallback(
    (slugs: string[]) => {
      persist(Array.from(new Set(slugs)));
    },
    [persist]
  );

  const clear = useCallback(() => {
    persist([]);
    notify("Lista limpa");
  }, [persist, notify]);

  return (
    <SavedListContext.Provider
      value={{
        savedSlugs,
        hydrated,
        isSaved,
        toggle,
        addMany,
        remove,
        replaceAll,
        clear,
        notify,
      }}
    >
      {children}
      {toast ? (
        <div className="toast" role="status" aria-live="polite">
          {toast}
        </div>
      ) : null}
    </SavedListContext.Provider>
  );
}

export function useSavedList() {
  const ctx = useContext(SavedListContext);
  if (!ctx) {
    throw new Error("useSavedList must be used inside SavedListProvider");
  }
  return ctx;
}
