"use client";

import Link from "next/link";
import { useMemo, useSyncExternalStore } from "react";
import { formatMoney, useStore } from "./Store";

type Order = { number: string; name: string; email: string; total: number; dueToday: number; shipping: number | null };

export function Confirmed() {
  const { currency } = useStore();
  // The order lives in this browser tab only; the server has none to show.
  const saved = useSyncExternalStore(
    () => () => {},
    () => sessionStorage.getItem("dukas-order"),
    () => null,
  );
  const order = useMemo<Order | null>(() => {
    try {
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  }, [saved]);

  return (
    <div className="chapter-paper flex min-h-svh flex-col items-center justify-center px-6 py-28 text-center">
      <p className="label text-gold">{order ? `Order ${order.number}` : "Order received"}</p>
      <h1 className="display mt-6 text-[clamp(3.2rem,12vw,8.5rem)] leading-[0.86]">
        Thank you{order?.name ? "," : "."}
        {order?.name && (
          <>
            <br />
            <em>{order.name}.</em>
          </>
        )}
      </h1>
      {order && (
        <p className="mt-8 text-lg tabular-nums">
          {formatMoney(order.total, currency)}
          {order.shipping === null ? " · shipping to be confirmed" : ""}
        </p>
      )}
      <p className="mx-auto mt-6 max-w-md leading-relaxed text-mute">
        This was a demonstration: no payment was taken and no order was placed. On the live site a confirmation would
        now be on its way to {order?.email || "your inbox"}, followed by a DHL tracking number.
      </p>
      <Link href="/" className="btn mt-10">
        Return to the house
      </Link>
    </div>
  );
}
