"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import type { Product } from "@/lib/catalog";
import { ProductCard } from "./ProductCard";

type Sort = "house" | "low" | "high";

function Chips<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: T[];
  value: T | null;
  onChange: (v: T | null) => void;
}) {
  if (options.length < 2) return null;
  return (
    <div className="flex flex-wrap items-center gap-1 md:shrink-0 md:flex-nowrap" role="group" aria-label={label}>
      <span className="label mr-2 w-14 text-mute md:w-auto">{label}</span>
      {options.map((option) => (
        <button
          key={option}
          onClick={() => onChange(value === option ? null : option)}
          aria-pressed={value === option}
          className={`h-9 whitespace-nowrap px-3 text-sm transition-colors duration-300 ${
            value === option ? "bg-fg text-bg" : "text-fg hover:bg-line"
          }`}
        >
          {option}
        </button>
      ))}
    </div>
  );
}

export function CollectionGrid({ products, breakImage }: { products: Product[]; breakImage?: string }) {
  const [type, setType] = useState<Product["type"] | null>(null);
  const [colour, setColour] = useState<Product["colour"] | null>(null);
  const [sort, setSort] = useState<Sort>("house");

  const types = useMemo(() => [...new Set(products.map((p) => p.type))], [products]);
  const colours = useMemo(() => [...new Set(products.map((p) => p.colour))], [products]);

  const shown = useMemo(() => {
    const list = products.filter((p) => (!type || p.type === type) && (!colour || p.colour === colour));
    if (sort === "low") list.sort((a, b) => a.price - b.price);
    if (sort === "high") list.sort((a, b) => b.price - a.price);
    // Pairs you can buy today come before those that have sold out.
    return list.sort((a, b) => Number(a.soldOut) - Number(b.soldOut));
  }, [products, type, colour, sort]);

  const filtered = Boolean(type || colour) || sort !== "house";
  const showBreak = breakImage && !filtered && shown.length >= 8;

  return (
    <section className="pb-28 md:pb-40" aria-label="Products">
      <div className="no-scrollbar flex flex-wrap items-center gap-x-8 gap-y-1 border-y border-line px-5 py-3 md:flex-nowrap md:overflow-x-auto md:px-10">
        <p className="label w-full shrink-0 py-2 tabular-nums md:w-auto md:py-0">
          {shown.length} {shown.length === 1 ? "style" : "styles"}
        </p>
        <Chips label="Shape" options={types} value={type} onChange={setType} />
        <Chips label="Colour" options={colours} value={colour} onChange={setColour} />
        <label className="flex shrink-0 items-center gap-2 md:ml-auto">
          <span className="label text-mute">Order</span>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as Sort)}
            className="h-9 cursor-pointer bg-transparent text-sm outline-none"
          >
            <option value="house">The house order</option>
            <option value="low">Price, ascending</option>
            <option value="high">Price, descending</option>
          </select>
        </label>
      </div>

      {shown.length === 0 ? (
        <div className="px-6 py-32 text-center">
          <p className="display text-4xl italic">Nothing in that combination.</p>
          <button
            className="label link-line mt-6"
            onClick={() => {
              setType(null);
              setColour(null);
            }}
          >
            Clear the selection
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-x-3 gap-y-10 px-3 pt-8 md:grid-cols-3 md:gap-x-5 md:gap-y-16 md:px-10 md:pt-12 xl:grid-cols-4">
          {shown.map((product, i) => (
            <div key={product.slug} className="contents">
              {showBreak && i === 6 && (
                <div className="relative col-span-2 row-span-2 min-h-[130vw] overflow-hidden md:min-h-0">
                  <Image
                    src={breakImage}
                    alt=""
                    fill
                    sizes="(min-width: 1280px) 50vw, (min-width: 768px) 66vw, 100vw"
                    className="object-cover"
                  />
                </div>
              )}
              <ProductCard product={product} priority={i < 4} />
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
