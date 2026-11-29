"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { bySlug, statusOf } from "@/lib/catalog";
import { useStore, type Line } from "./Store";

export function BagLine({ line, compact = false }: { line: Line; compact?: boolean }) {
  const { money, setQty, remove, setBagOpen } = useStore();
  const product = bySlug(line.slug);
  if (!product) return null;
  const status = statusOf(product);

  return (
    <li className="flex gap-4 py-5">
      <Link
        href={`/product/${product.slug}`}
        onClick={() => setBagOpen(false)}
        className="tile block h-28 w-24 shrink-0"
      >
        <Image src={product.images[0].src} alt={product.name} fill sizes="96px" className="object-cover" />
      </Link>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-3">
          <p className="display text-xl leading-tight">{product.name}</p>
          <p className="shrink-0 text-sm tabular-nums">{money(product.price * line.qty)}</p>
        </div>
        <p className="label mt-2 text-mute">
          EU {line.size}
          {line.option ? ` · ${line.option}` : ""}
        </p>
        {status && <p className="label mt-1 text-gold">{status}</p>}
        {!compact && (
          <div className="mt-auto flex items-center justify-between pt-3">
            <div className="flex items-center border border-line">
              <button
                onClick={() => setQty(line.key, line.qty - 1)}
                className="h-9 w-9 text-lg leading-none"
                aria-label={`Remove one ${product.name}`}
              >
                −
              </button>
              <span className="w-6 text-center text-sm tabular-nums">{line.qty}</span>
              <button
                onClick={() => setQty(line.key, line.qty + 1)}
                className="h-9 w-9 text-lg leading-none"
                aria-label={`Add one more ${product.name}`}
              >
                +
              </button>
            </div>
            <button onClick={() => remove(line.key)} className="label link-line text-mute">
              Remove
            </button>
          </div>
        )}
        {compact && <p className="label mt-auto text-mute">Qty {line.qty}</p>}
      </div>
    </li>
  );
}

export function BagDrawer() {
  const { bagOpen, setBagOpen, lines, subtotal, money, currency, count } = useStore();

  useEffect(() => {
    if (!bagOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setBagOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [bagOpen, setBagOpen]);

  return (
    <AnimatePresence>
      {bagOpen && (
        <>
          <motion.div
            key="scrim"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            onClick={() => setBagOpen(false)}
            className="fixed inset-0 z-50 bg-black/55 backdrop-blur-[2px]"
          />
          <motion.aside
            key="bag"
            role="dialog"
            aria-modal="true"
            aria-label="Your bag"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.7, ease: [0.22, 0.8, 0.2, 1] }}
            className="chapter-paper fixed inset-y-0 right-0 z-50 flex w-full max-w-[30rem] flex-col"
          >
            <div className="flex h-16 items-center justify-between px-6 md:h-20 md:px-8">
              <p className="label">Your bag ({count})</p>
              <button onClick={() => setBagOpen(false)} className="label -mr-2 h-11 px-2">
                Close
              </button>
            </div>

            {lines.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
                <p className="display text-4xl italic">Nothing yet.</p>
                <p className="mt-4 max-w-xs text-sm text-mute">The new collection is waiting for you.</p>
                <Link href="/collection/amour" className="btn mt-8" onClick={() => setBagOpen(false)}>
                  Discover Amour
                </Link>
              </div>
            ) : (
              <>
                <ul className="flex-1 divide-y divide-line overflow-y-auto px-6 md:px-8">
                  {lines.map((line) => (
                    <BagLine key={line.key} line={line} />
                  ))}
                </ul>
                <div className="border-t border-line px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-5 md:px-8">
                  <div className="flex items-baseline justify-between">
                    <p className="label">Subtotal</p>
                    <p className="display text-2xl tabular-nums">{money(subtotal)}</p>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-mute">
                    {currency === "USD"
                      ? "Dollar prices are indicative. Your order is charged in euros. "
                      : "Prices include VAT. "}
                    DHL Express shipping is added at checkout.
                  </p>
                  <Link href="/checkout" className="btn mt-5 w-full" onClick={() => setBagOpen(false)}>
                    Checkout
                  </Link>
                  <p className="label mt-4 text-center text-mute">Card · Klarna · IRIS</p>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
