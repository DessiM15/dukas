"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import type { CollectionMeta, Product } from "@/lib/catalog";
import { ProductCard } from "./ProductCard";
import { Reveal } from "./Motion";
import { useStore } from "./Store";

function Fold({ title, children, open = false }: { title: string; children: React.ReactNode; open?: boolean }) {
  return (
    <details className="group border-b border-line" open={open}>
      <summary className="flex cursor-pointer list-none items-center justify-between py-5 [&::-webkit-details-marker]:hidden">
        <span className="label">{title}</span>
        <span className="text-lg font-light transition-transform duration-500 ease-lux group-open:rotate-45">+</span>
      </summary>
      <div className="pb-6 text-sm leading-relaxed text-mute">{children}</div>
    </details>
  );
}

export function ProductView({
  product,
  collection,
  related,
}: {
  product: Product;
  collection: CollectionMeta;
  related: Product[];
}) {
  const { add, money } = useStore();
  const [size, setSize] = useState<string | null>(null);
  const [option, setOption] = useState<string | null>(product.option ? product.option.values[0] : null);
  const [frame, setFrame] = useState(0);
  const [nudge, setNudge] = useState(false);
  const sizesRef = useRef<HTMLDivElement>(null);

  const addToBag = () => {
    if (!size) {
      // No size yet: bring the sizes into view and ask, instead of failing silently.
      setNudge(true);
      sizesRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    add(product.slug, size, option ?? undefined);
  };

  const cta = product.soldOut
    ? "Sold out"
    : !size
      ? "Select your size"
      : product.availability.kind === "preorder"
        ? "Pre-order"
        : "Add to bag";

  return (
    <>
      <div className="pt-16 md:grid md:grid-cols-12 md:gap-10 md:px-10 md:pt-28">
        {/* ── Gallery: swipe on a phone, a quiet mosaic on larger screens ── */}
        <div className="md:col-span-7">
          <div
            className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto md:hidden"
            onScroll={(e) => {
              const el = e.currentTarget;
              setFrame(Math.round(el.scrollLeft / el.clientWidth));
            }}
          >
            {product.images.map((image, i) => (
              <div key={image.src} className="tile aspect-[4/5] w-full shrink-0 snap-center">
                <Image
                  src={image.src}
                  alt={`${product.name}, view ${i + 1}`}
                  fill
                  priority={i === 0}
                  sizes="100vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
          {product.images.length > 1 && (
            <div className="flex justify-center gap-1.5 py-4 md:hidden" aria-hidden>
              {product.images.map((image, i) => (
                <span
                  key={image.src}
                  className={`h-px transition-all duration-500 ${i === frame ? "w-8 bg-fg" : "w-4 bg-line"}`}
                />
              ))}
            </div>
          )}

          <div className="hidden grid-cols-2 gap-3 md:grid">
            {product.images.map((image, i) => (
              <div
                key={image.src}
                className={`tile aspect-square ${i === 0 || (product.images.length % 2 === 0 && i === product.images.length - 1) ? "col-span-2" : ""}`}
              >
                <Image
                  src={image.src}
                  alt={`${product.name}, view ${i + 1}`}
                  fill
                  priority={i === 0}
                  sizes={i === 0 ? "58vw" : "29vw"}
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        {/* ── The decision ── */}
        <div className="px-5 pb-10 pt-4 md:col-span-5 md:px-0 md:pt-0">
          <div className="mx-auto max-w-md text-center md:sticky md:top-28">
            <Link href={`/collection/${collection.slug}`} className="label link-line text-gold">
              {collection.title} · {collection.kicker}
            </Link>
            <h1 className="display mt-6 text-[clamp(2.75rem,11vw,4.5rem)]">{product.name}</h1>
            <p className="mt-5 text-lg tabular-nums">
              {product.compareAt && <s className="mr-3 text-mute">{money(product.compareAt)}</s>}
              {money(product.price)}
            </p>
            {product.availability.note && <p className="mt-4 text-sm text-mute">{product.availability.note}</p>}

            {product.option && (
              <div className="mt-9">
                <p className="label text-mute">{product.option.label}</p>
                <div className="mt-3 flex flex-wrap justify-center gap-2">
                  {product.option.values.map((value) => (
                    <button
                      key={value}
                      onClick={() => setOption(value)}
                      aria-pressed={option === value}
                      className={`min-h-11 border px-4 py-2 text-sm transition-colors duration-300 ${
                        option === value ? "border-fg bg-fg text-bg" : "border-line hover:border-fg"
                      }`}
                    >
                      {value}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div ref={sizesRef} className="mt-9">
              <p className={`label transition-colors ${nudge && !size ? "text-gold" : "text-mute"}`}>
                {nudge && !size ? "Please choose your size" : "Size (EU)"}
              </p>
              <div className="mt-3 flex flex-wrap justify-center gap-2">
                {product.sizes.map((s) => (
                  <button
                    key={s.size}
                    disabled={!s.inStock}
                    onClick={() => setSize(s.size)}
                    aria-pressed={size === s.size}
                    className={`h-12 w-12 border text-sm tabular-nums transition-colors duration-300 disabled:border-transparent disabled:line-through disabled:opacity-30 ${
                      size === s.size ? "border-fg bg-fg text-bg" : "border-line hover:border-fg"
                    }`}
                  >
                    {s.size}
                  </button>
                ))}
              </div>
              {product.fit && <p className="mt-3 text-sm text-mute">{product.fit}.</p>}
            </div>

            <button onClick={addToBag} disabled={product.soldOut} className="btn mt-8 hidden w-full md:inline-flex">
              {cta}
              {!product.soldOut && size && <span className="tabular-nums opacity-70">{money(product.price)}</span>}
            </button>
            <p className="label mt-5 hidden text-mute md:block">DHL Express · Insured · Signed for</p>

            <div className="mt-10 border-t border-line text-left">
              <Fold title="The details" open>
                <ul className="space-y-1.5">
                  {product.details.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </Fold>
              <Fold title="Size and fit">
                <p>
                  Dukas follows Italian (EU) sizing.{product.fit ? ` For this style: ${product.fit.toLowerCase()}.` : ""}{" "}
                  If you are between sizes or need one not shown, the Salon will advise you before you order.
                </p>
                <Link href="/appointment" className="link-line mt-3 text-fg">
                  Ask the Salon
                </Link>
              </Fold>
              <Fold title="Delivery and returns">
                <p>
                  Sent by DHL Express, insured until it reaches you, and signed for on arrival. Greece €15, about three
                  business days. Europe €35, three to seven business days. For the United States and the rest of the
                  world the house confirms shipping with you before dispatch; import duties are paid by the recipient.
                </p>
                <p className="mt-3">
                  {product.availability.kind === "made"
                    ? "A pair made to order is made for you alone and cannot be returned or exchanged unless it is faulty."
                    : "You may return your pair within fourteen days of receiving it, unworn, in its box and dust bag."}
                </p>
                {product.availability.kind === "preorder" && (
                  <p className="mt-3">
                    Pre-order: half is paid today and the balance when your pair is ready. You may withdraw at any
                    time before delivery and your deposit is returned.
                  </p>
                )}
                <Link href="/care" className="link-line mt-3 text-fg">
                  Client care
                </Link>
              </Fold>
            </div>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="pb-36 pt-20 md:pb-40 md:pt-36" aria-labelledby="also">
          <Reveal className="mb-10 text-center md:mb-14">
            <h2 id="also" className="display text-[clamp(2.4rem,7vw,5rem)]">
              Also from <em>{collection.title}</em>
            </h2>
          </Reveal>
          <div className="grid grid-cols-2 gap-x-3 gap-y-10 px-3 md:hidden">
            {related.slice(0, 4).map((p) => (
              <ProductCard key={p.slug} product={p} sizes="50vw" />
            ))}
          </div>
          <div className="no-scrollbar hidden snap-x snap-proximity gap-5 overflow-x-auto px-10 md:flex">
            {related.map((p) => (
              <div key={p.slug} className="w-[62vw] shrink-0 snap-start sm:w-[40vw] lg:w-[23vw]">
                <ProductCard product={p} sizes="(min-width: 1024px) 23vw, (min-width: 640px) 40vw, 62vw" />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ── Phone: the button never leaves the thumb ── */}
      <div className="chapter-paper fixed inset-x-0 bottom-0 z-30 border-t border-line px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 md:hidden">
        <button onClick={addToBag} disabled={product.soldOut} className="btn w-full">
          {cta}
          {!product.soldOut && (
            <span className="tabular-nums opacity-70">
              {size ? `EU ${size} · ` : ""}
              {money(product.price)}
            </span>
          )}
        </button>
      </div>
    </>
  );
}
