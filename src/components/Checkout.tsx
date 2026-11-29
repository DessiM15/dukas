"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { bySlug } from "@/lib/catalog";
import { BagLine } from "./BagDrawer";
import { useStore } from "./Store";

/* A demonstration checkout. It shows the intended flow on one page and takes
   no payment: card details would be entered on the bank's own secure page, as
   they are on the live store today. */

const EUROPE = [
  "Austria", "Belgium", "Bulgaria", "Croatia", "Cyprus", "Czechia", "Denmark", "Estonia", "Finland", "France",
  "Germany", "Hungary", "Ireland", "Italy", "Latvia", "Lithuania", "Luxembourg", "Malta", "Netherlands", "Norway",
  "Poland", "Portugal", "Romania", "Slovakia", "Slovenia", "Spain", "Sweden", "Switzerland", "United Kingdom",
];

type Shipping = { cost: number | null; label: string; eta: string };

function shippingFor(country: string): Shipping {
  if (country === "Greece") return { cost: 15, label: "DHL Express, Greece", eta: "About 3 business days after dispatch" };
  if (EUROPE.includes(country))
    return { cost: 35, label: "DHL Express, Europe", eta: "3 to 7 business days after dispatch" };
  return {
    cost: null,
    label: "DHL Express, international",
    eta: "The house confirms shipping with you before dispatch. Import duties are paid on delivery.",
  };
}

/** A made-up reference for the demonstration confirmation screen. */
const demoOrderNumber = () => `DK-${Math.floor(100000 + Math.random() * 900000)}`;

const PAYMENTS = [
  { id: "card", label: "Card", note: "Entered on the bank’s secure page after you place the order." },
  { id: "klarna", label: "Klarna", note: "Pay later or in instalments, subject to Klarna’s approval." },
  { id: "iris", label: "IRIS", note: "Instant bank payment for Greek accounts." },
];

export function Checkout() {
  const router = useRouter();
  const { lines, subtotal, money, clear, ready, currency } = useStore();
  const [country, setCountry] = useState("Greece");
  const [payment, setPayment] = useState("card");
  const [showSummary, setShowSummary] = useState(false);

  const shipping = shippingFor(country);
  const total = subtotal + (shipping.cost ?? 0);
  // Pre-order pairs take a 50% deposit; everything else is paid in full.
  const deposit = lines.reduce((sum, l) => {
    const p = bySlug(l.slug);
    return p && p.availability.kind === "preorder" ? sum + (p.price * l.qty) / 2 : sum;
  }, 0);
  const dueToday = total - deposit;

  if (ready && lines.length === 0) {
    return (
      <div className="chapter-paper flex min-h-svh flex-col items-center justify-center px-6 text-center">
        <p className="display text-5xl italic">Your bag is empty.</p>
        <Link href="/collection/amour" className="btn mt-8">
          Discover Amour
        </Link>
      </div>
    );
  }

  const place = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const order = {
      number: demoOrderNumber(),
      name: String(data.get("first") ?? ""),
      email: String(data.get("email") ?? ""),
      country,
      lines,
      subtotal,
      shipping: shipping.cost,
      total,
      dueToday,
    };
    sessionStorage.setItem("dukas-order", JSON.stringify(order));
    clear();
    router.push("/checkout/confirmed");
  };

  const summary = (
    <>
      <ul className="divide-y divide-line">
        {lines.map((line) => (
          <BagLine key={line.key} line={line} compact />
        ))}
      </ul>
      <dl className="space-y-3 border-t border-line pt-5 text-sm">
        <div className="flex justify-between">
          <dt className="text-mute">Subtotal</dt>
          <dd className="tabular-nums">{money(subtotal)}</dd>
        </div>
        <div className="flex justify-between gap-6">
          <dt className="text-mute">{shipping.label}</dt>
          <dd className="shrink-0 tabular-nums">{shipping.cost === null ? "Confirmed with you" : money(shipping.cost)}</dd>
        </div>
        <div className="flex items-baseline justify-between border-t border-line pt-4">
          <dt className="label">Total</dt>
          <dd className="display text-3xl tabular-nums">{money(total)}</dd>
        </div>
        {deposit > 0 && (
          <div className="flex justify-between text-gold">
            <dt>Due today (pre-order deposit applied)</dt>
            <dd className="tabular-nums">{money(dueToday)}</dd>
          </div>
        )}
      </dl>
      <p className="mt-4 text-xs leading-relaxed text-mute">
        {currency === "USD" ? "Dollar amounts are indicative; the order is charged in euros. " : "Prices include VAT. "}
        {shipping.eta}.
      </p>
    </>
  );

  return (
    <div className="chapter-paper min-h-svh pb-24 pt-20 md:pt-28">
      <p className="mx-auto max-w-6xl px-5 text-center text-xs uppercase tracking-[0.2em] text-oxblood md:px-10">
        Demonstration checkout. No payment is taken and nothing is sent.
      </p>

      <div className="mx-auto mt-8 grid max-w-6xl gap-10 px-5 md:grid-cols-[1fr_24rem] md:gap-20 md:px-10">
        {/* Phone: the order folds away so the form starts on the first screen. */}
        <div className="border-y border-line md:hidden">
          <button
            onClick={() => setShowSummary((v) => !v)}
            aria-expanded={showSummary}
            className="flex w-full items-center justify-between py-4"
          >
            <span className="label">{showSummary ? "Hide" : "Show"} order</span>
            <span className="display text-xl tabular-nums">{money(total)}</span>
          </button>
          {showSummary && <div className="pb-5">{summary}</div>}
        </div>

        <form onSubmit={place} className="space-y-12">
          <div>
            <p className="label text-mute">Express</p>
            <div className="mt-3 grid grid-cols-2 gap-3">
              <button type="submit" className="btn" style={{ background: "#000", color: "#fff", borderColor: "#000" }}>
                 Pay
              </button>
              <button type="submit" className="btn" style={{ background: "#ffb3c7", color: "#17120f", borderColor: "#ffb3c7" }}>
                Klarna
              </button>
            </div>
            <p className="label mt-6 text-center text-mute">Or continue below</p>
          </div>

          <fieldset>
            <legend className="display text-3xl italic">Contact</legend>
            <div className="mt-4 space-y-2">
              <input className="field" type="email" name="email" placeholder="Email address" autoComplete="email" required />
              <input className="field" type="tel" name="phone" placeholder="Telephone, for the courier" autoComplete="tel" required />
            </div>
          </fieldset>

          <fieldset>
            <legend className="display text-3xl italic">Delivery</legend>
            <div className="mt-4 grid grid-cols-2 gap-x-5 gap-y-2">
              <label className="col-span-2">
                <span className="sr-only">Country</span>
                <select className="field" value={country} onChange={(e) => setCountry(e.target.value)} autoComplete="country-name">
                  <option>Greece</option>
                  <option>United States</option>
                  {EUROPE.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                  <option>Rest of the world</option>
                </select>
              </label>
              <input className="field" name="first" placeholder="First name" autoComplete="given-name" required />
              <input className="field" name="last" placeholder="Last name" autoComplete="family-name" required />
              <input className="field col-span-2" name="address" placeholder="Street address" autoComplete="street-address" required />
              <input className="field" name="city" placeholder="City" autoComplete="address-level2" required />
              <input className="field" name="postcode" placeholder="Postal code" autoComplete="postal-code" required />
            </div>
            <p className="mt-4 text-sm text-mute">
              {shipping.label}
              {shipping.cost !== null ? ` · ${money(shipping.cost)}` : ""}. {shipping.eta}.
            </p>
          </fieldset>

          <fieldset>
            <legend className="display text-3xl italic">Payment</legend>
            <div className="mt-4 divide-y divide-line border-y border-line">
              {PAYMENTS.map((p) => (
                <label key={p.id} className="flex cursor-pointer items-start gap-4 py-4">
                  <input
                    type="radio"
                    name="payment"
                    value={p.id}
                    checked={payment === p.id}
                    onChange={() => setPayment(p.id)}
                    className="mt-1 h-4 w-4 accent-[#15120f]"
                  />
                  <span>
                    <span className="label block">{p.label}</span>
                    <span className="mt-1 block text-sm text-mute">{p.note}</span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <div>
            <button type="submit" className="btn w-full">
              Place order
              <span className="tabular-nums opacity-70">{money(deposit > 0 ? dueToday : total)}</span>
            </button>
            <p className="mt-4 text-center text-xs leading-relaxed text-mute">
              Insured DHL Express delivery, signed for. Fourteen days to return, except pairs made to order.
            </p>
          </div>
        </form>

        <aside className="hidden md:block">
          <div className="sticky top-28">
            <p className="label mb-2">Your order</p>
            {summary}
          </div>
        </aside>
      </div>
    </div>
  );
}
