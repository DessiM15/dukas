"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { statusOf, type Product } from "@/lib/catalog";
import { useStore } from "./Store";

/* Size is chosen on the card itself: one tap opens the sizes, the next puts the
   pair in the bag. Styles with a second choice (bracelet, ribbons) go to their
   own page instead. */
export function ProductCard({
  product,
  sizes = "(min-width: 1280px) 25vw, (min-width: 768px) 33vw, 50vw",
  priority = false,
}: {
  product: Product;
  sizes?: string;
  priority?: boolean;
}) {
  const { add, money } = useStore();
  const [picking, setPicking] = useState(false);
  const status = statusOf(product);
  const second = product.images[1];
  const href = `/product/${product.slug}`;
  const quick = !product.option && !product.soldOut;

  return (
    <article className="group relative" onMouseLeave={() => setPicking(false)}>
      <div className="tile aspect-[4/5]">
        <Link href={href} aria-label={product.name} className="absolute inset-0">
          <Image
            src={product.images[0].src}
            alt={product.name}
            fill
            sizes={sizes}
            priority={priority}
            className={`object-cover transition-[opacity,transform] duration-[1200ms] ease-lux group-hover:scale-[1.03] ${second ? "md:group-hover:opacity-0" : ""}`}
          />
          {second && (
            <Image
              src={second.src}
              alt=""
              fill
              sizes={sizes}
              className="hidden object-cover opacity-0 transition-opacity duration-[1200ms] ease-lux md:block md:group-hover:opacity-100"
            />
          )}
        </Link>

        {status && (
          <p className="label pointer-events-none absolute left-3 top-3 text-[0.5625rem] text-ink/70 md:left-4 md:top-4">
            {status}
          </p>
        )}

        {quick && !picking && (
          <button
            onClick={() => setPicking(true)}
            aria-label={`Choose a size for ${product.name}`}
            className="absolute bottom-2 right-2 flex h-10 w-10 items-center justify-center text-xl font-light text-ink transition-opacity duration-500 md:bottom-3 md:right-3 md:opacity-0 md:group-hover:opacity-100 md:focus-visible:opacity-100"
          >
            +
          </button>
        )}

        {quick && picking && (
          <div className="absolute inset-x-0 bottom-0 bg-ivory/95 px-2 py-3 text-ink backdrop-blur-sm">
            <p className="label mb-2 text-center text-[0.5625rem] text-ink/60">Select size (EU)</p>
            <div className="flex flex-wrap justify-center gap-1">
              {product.sizes.map((s) => (
                <button
                  key={s.size}
                  disabled={!s.inStock}
                  onClick={() => {
                    add(product.slug, s.size);
                    setPicking(false);
                  }}
                  className="h-10 min-w-10 px-1 text-sm tabular-nums transition-colors hover:bg-ink hover:text-ivory disabled:text-ink/25 disabled:line-through disabled:hover:bg-transparent disabled:hover:text-ink/25"
                >
                  {s.size}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <Link href={href} className="mt-3 block md:mt-4">
        <h3 className="display text-lg leading-tight md:text-xl">{product.name}</h3>
        <p className="mt-1.5 text-sm tabular-nums text-mute">
          {product.compareAt && <s className="mr-2 opacity-60">{money(product.compareAt)}</s>}
          {money(product.price)}
        </p>
      </Link>
    </article>
  );
}
