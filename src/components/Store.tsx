"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { bySlug } from "@/lib/catalog";

export type Currency = "EUR" | "USD";
export type Mood = "noir" | "dusk";

/** Indicative only. Orders are charged in euros; the mockup uses a fixed rate. */
export const EUR_TO_USD = 1.1;

export type Line = { key: string; slug: string; size: string; option?: string; qty: number };

type StoreValue = {
  ready: boolean;
  lines: Line[];
  count: number;
  subtotal: number;
  add: (slug: string, size: string, option?: string) => void;
  setQty: (key: string, qty: number) => void;
  remove: (key: string) => void;
  clear: () => void;
  bagOpen: boolean;
  setBagOpen: (open: boolean) => void;
  currency: Currency;
  setCurrency: (c: Currency) => void;
  money: (eur: number) => string;
  mood: Mood;
  setMood: (m: Mood) => void;
};

const StoreContext = createContext<StoreValue | null>(null);

export function useStore() {
  const value = useContext(StoreContext);
  if (!value) throw new Error("useStore must be used inside <StoreProvider>");
  return value;
}

export function formatMoney(eur: number, currency: Currency) {
  if (currency === "USD") {
    return `$${Math.round(eur * EUR_TO_USD).toLocaleString("en-US")}`;
  }
  const cents = Number.isInteger(eur) ? 0 : 2;
  return `€${eur.toLocaleString("en-US", { minimumFractionDigits: cents, maximumFractionDigits: cents })}`;
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  const [lines, setLines] = useState<Line[]>([]);
  const [bagOpen, setBagOpen] = useState(false);
  const [currency, setCurrencyState] = useState<Currency>("EUR");
  const [mood, setMoodState] = useState<Mood>("noir");

  // Saved choices are read after mount so the server and first client render match.
  /* eslint-disable react-hooks/set-state-in-effect -- one-time read of the saved
     bag, currency and mood from the browser, which do not exist on the server */
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("dukas-bag") ?? "[]") as Line[];
      setLines(saved.filter((l) => bySlug(l.slug)));
      if (localStorage.getItem("dukas-currency") === "USD") setCurrencyState("USD");
    } catch {
      // A corrupt saved bag is dropped rather than breaking the page.
    }
    setMoodState(document.documentElement.dataset.mood === "dusk" ? "dusk" : "noir");
    setReady(true);
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  useEffect(() => {
    if (ready) localStorage.setItem("dukas-bag", JSON.stringify(lines));
  }, [lines, ready]);

  const setCurrency = useCallback((c: Currency) => {
    setCurrencyState(c);
    localStorage.setItem("dukas-currency", c);
  }, []);

  const setMood = useCallback((m: Mood) => {
    setMoodState(m);
    document.documentElement.dataset.mood = m;
    localStorage.setItem("dukas-mood", m);
  }, []);

  const add = useCallback((slug: string, size: string, option?: string) => {
    const key = [slug, size, option ?? ""].join("|");
    setLines((prev) => {
      const found = prev.find((l) => l.key === key);
      if (found) return prev.map((l) => (l.key === key ? { ...l, qty: l.qty + 1 } : l));
      return [...prev, { key, slug, size, option, qty: 1 }];
    });
    setBagOpen(true);
  }, []);

  const setQty = useCallback((key: string, qty: number) => {
    setLines((prev) =>
      qty <= 0 ? prev.filter((l) => l.key !== key) : prev.map((l) => (l.key === key ? { ...l, qty } : l)),
    );
  }, []);

  const remove = useCallback((key: string) => setLines((prev) => prev.filter((l) => l.key !== key)), []);
  const clear = useCallback(() => setLines([]), []);

  const value = useMemo<StoreValue>(() => {
    const count = lines.reduce((n, l) => n + l.qty, 0);
    const subtotal = lines.reduce((sum, l) => sum + (bySlug(l.slug)?.price ?? 0) * l.qty, 0);
    return {
      ready,
      lines,
      count,
      subtotal,
      add,
      setQty,
      remove,
      clear,
      bagOpen,
      setBagOpen,
      currency,
      setCurrency,
      money: (eur: number) => formatMoney(eur, currency),
      mood,
      setMood,
    };
  }, [ready, lines, add, setQty, remove, clear, bagOpen, currency, setCurrency, mood, setMood]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}
