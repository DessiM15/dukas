import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Client Care",
  description: "Delivery, returns, pre-orders, special orders and payment at DUKAS.",
};

const SECTIONS: { id: string; title: string; items: [string, string][] }[] = [
  {
    id: "delivery",
    title: "Delivery",
    items: [
      ["Carrier", "Every order travels with DHL Express, insured until it reaches you. A signature is required on delivery."],
      ["Dispatch", "Pairs in stock leave Athens within five business days."],
      ["Greece", "€15. About three business days after dispatch."],
      ["Europe", "€35, including Cyprus, Switzerland and the United Kingdom. Three to seven business days after dispatch."],
      ["United States and rest of the world", "Shipping is quoted on request. Please contact the house before ordering."],
      ["Duties", "Within the EU there are none. Outside the EU, import duties and taxes are paid by the recipient."],
      ["Addresses", "Street addresses only, one per order. No P.O. boxes or freight forwarders."],
    ],
  },
  {
    id: "returns",
    title: "Returns and exchanges",
    items: [
      ["Fourteen days", "You may withdraw from an online purchase within fourteen days of receiving it, without giving a reason. This includes reduced pairs."],
      ["Condition", "Try them on a clean, soft surface. Return them with tags and seals, in the shoe box and dust bag, inside an outer box."],
      ["Return shipping", "Paid by you. A DHL collection arranged by the house costs €15 from Greece or €35 from Europe and is deducted from the refund."],
      ["Refunds", "Made within fourteen days to your original payment method, including the original standard delivery cost."],
      ["Exchanges", "Possible for size or style, subject to availability. Shipping both ways is paid by you."],
    ],
  },
  {
    id: "orders",
    title: "Pre-orders and special orders",
    items: [
      ["Pre-orders", "For pairs not yet in stock. Half is paid when you order, the balance when your pair is ready. Your fourteen-day right to return still applies, and you may withdraw before delivery for a full refund of the deposit."],
      ["Special orders", "Made to your specification, in four to eight weeks. Because they are made for you alone, they cannot be returned, exchanged or refunded unless faulty."],
    ],
  },
  {
    id: "payment",
    title: "Payment",
    items: [
      ["Methods", "Credit and debit cards through Alpha Bank e-Commerce, Klarna, IRIS instant payment and bank wire."],
      ["Security", "Card details are entered on the bank’s secure pages. The house never sees or stores your full card number."],
      ["Prices", "In euros, including VAT. Dollar prices on this site are indicative."],
      ["Gift card", "From €100 to €1,000 in steps of €50, valid for twelve months, online and at the Salon."],
    ],
  },
  {
    id: "sizing",
    title: "Sizing",
    items: [
      ["Italian sizing", "Dukas follows Italian (EU) sizes. Where a style runs large or relaxed, its page says so."],
      ["Unsure", "Write or call before ordering and the Salon will advise you."],
    ],
  },
];

export default function Care() {
  return (
    <div className="mx-auto max-w-4xl px-6 pb-32 pt-32 md:pt-44">
      <header className="text-center">
        <p className="label text-gold">At your service</p>
        <h1 className="display mt-6 text-[clamp(3.4rem,13vw,9rem)] leading-[0.85]">
          Client <em>Care</em>
        </h1>
        <nav aria-label="Sections" className="mt-10 flex flex-wrap justify-center gap-x-7 gap-y-3">
          {SECTIONS.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="label link-line text-mute">
              {s.title}
            </a>
          ))}
        </nav>
      </header>

      {SECTIONS.map((section) => (
        <section key={section.id} id={section.id} className="scroll-mt-28 pt-24">
          <h2 className="display text-center text-4xl italic md:text-5xl">{section.title}</h2>
          <dl className="mt-10 divide-y divide-line border-y border-line">
            {section.items.map(([term, text]) => (
              <div key={term} className="grid gap-2 py-6 md:grid-cols-[14rem_1fr] md:gap-10">
                <dt className="label pt-1">{term}</dt>
                <dd className="leading-relaxed text-mute">{text}</dd>
              </div>
            ))}
          </dl>
        </section>
      ))}

      <div className="pt-24 text-center">
        <p className="display text-3xl">
          Anything else? <em>Ask the Salon.</em>
        </p>
        <Link href="/appointment" className="btn btn-ghost mt-8">
          Contact
        </Link>
      </div>
    </div>
  );
}
