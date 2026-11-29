"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { bySlug, statusOf } from "@/lib/catalog";
import { Logo } from "../Logo";
import { useStore } from "../Store";

/* THE MONUMENT
   One shoe holds the centre of the screen. The reader's scroll turns it, names
   what it is made of, and ends with the sizes: the whole pitch for a single
   pair, without leaving the first screen. */

type Cast = {
  slug: string;
  frames: [string, string, string];
  notes: { big: string; unit?: string; small: string }[];
};

const CAST: Record<"noir" | "dusk", Cast> = {
  noir: {
    slug: "amour-sensuelle",
    frames: [
      "/products/amour-sensuelle/04.jpg",
      "/products/amour-sensuelle/03.jpg",
      "/products/amour-sensuelle/01.jpg",
    ],
    notes: [
      { big: "120", unit: "mm", small: "A covered leather heel, on a forty millimetre platform." },
      { big: "24K", small: "The signature DD, finished in gold." },
      { big: "Lace", small: "Laid over suede. Padded leather within. Made in Hellas." },
    ],
  },
  dusk: {
    slug: "amour-roses-sandals-12-ivoire",
    frames: [
      "/products/amour-roses-sandals-12-ivoire/03.jpg",
      "/products/amour-roses-sandals-12-ivoire/05.jpg",
      "/products/amour-roses-sandals-12-ivoire/06.jpg",
    ],
    notes: [
      { big: "120", unit: "mm", small: "A covered leather heel, drawn in a single line." },
      { big: "24K", small: "The signature DD, finished in gold." },
      { big: "Roses", small: "One at each toe, in nappa. Made in Hellas." },
    ],
  },
};

function useWindow(p: MotionValue<number>, from: number, to: number) {
  return useTransform(p, [from, from + 0.05, to - 0.05, to], [0, 1, 1, 0]);
}

export function MonumentHome({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { mood, add, money } = useStore();
  const cast = CAST[mood];
  const product = bySlug(cast.slug)!;
  const status = statusOf(product);
  const light = mood === "dusk";

  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const logoOpacity = useTransform(p, [0, 0.12, 0.2], [1, 1, 0]);
  const logoScale = useTransform(p, [0, 0.2], [1, 1.25]);
  const introOpacity = useTransform(p, [0, 0.1, 0.17], [1, 1, 0]);

  const shoeScale = useTransform(p, [0, 0.16, 0.8, 0.96], [0.84, 1, 1, 0.62]);
  const shoeY = useTransform(p, [0.8, 0.96], ["0svh", "-17svh"]);
  const shoeRotate = useTransform(p, [0, 0.8], [-3, 3]);

  const frame0 = useTransform(p, [0, 0.4, 0.45, 0.8, 0.85, 1], [1, 1, 0, 0, 1, 1]);
  const frame1 = useTransform(p, [0.4, 0.45, 0.6, 0.65], [0, 1, 1, 0]);
  const frame2 = useTransform(p, [0.6, 0.65, 0.8, 0.85], [0, 1, 1, 0]);
  const frames = [frame0, frame1, frame2];

  const note0 = useWindow(p, 0.2, 0.41);
  const note1 = useWindow(p, 0.43, 0.61);
  const note2 = useWindow(p, 0.63, 0.81);
  const notes = [note0, note1, note2];
  const noteY = useTransform(p, [0.2, 0.81], [40, -40]);

  const buyOpacity = useTransform(p, [0.86, 0.95], [0, 1]);
  const buyY = useTransform(p, [0.86, 0.95], [30, 0]);
  const buyEvents = useTransform(p, (v) => (v > 0.88 ? "auto" : "none"));

  const spot = light
    ? "radial-gradient(60% 46% at 50% 47%, rgba(255,255,255,.75) 0%, transparent 100%)"
    : "radial-gradient(52% 44% at 50% 47%, #8c8c90 0%, #57575a 38%, transparent 100%)";

  return (
    <>
      <div ref={ref} className="relative" style={{ height: "520svh" }}>
        <div className="sticky top-0 h-svh overflow-hidden bg-bg">
          <div className="absolute inset-0" style={{ background: spot }} />

          {/* The name of the house stands behind the shoe, then steps back. */}
          <motion.div
            style={{ opacity: logoOpacity, scale: logoScale }}
            className="absolute inset-x-0 top-[13svh] flex justify-center px-4 md:top-[11svh]"
          >
            <Logo className="w-[92vw] max-w-[1500px]" />
          </motion.div>

          <motion.div
            style={{ scale: shoeScale, y: shoeY, rotate: shoeRotate }}
            className={`absolute left-1/2 top-[47%] aspect-square w-[min(96vw,74svh)] -translate-x-1/2 -translate-y-1/2 ${light ? "mix-blend-multiply" : ""}`}
          >
            {cast.frames.map((src, i) => (
              <motion.div key={src} style={{ opacity: frames[i] }} className="absolute inset-0">
                <Image
                  src={src}
                  alt={i === 0 ? product.name : ""}
                  fill
                  priority={i === 0}
                  sizes="(min-width: 768px) 74svh, 96vw"
                  className={`object-contain ${light ? "" : "feather-spot"}`}
                />
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            style={{ opacity: introOpacity }}
            className="absolute inset-x-0 bottom-[max(1.75rem,env(safe-area-inset-bottom))] flex flex-col items-center gap-3 px-6 text-center"
          >
            <p className="display text-3xl italic md:text-4xl">{product.name}</p>
            <p className="label">Fall 2026 · Scroll</p>
          </motion.div>

          {/* What it is made of, one fact at a time, set off-axis around the shoe. */}
          {cast.notes.map((note, i) => (
            <motion.div
              key={note.big}
              style={{ opacity: notes[i], y: noteY }}
              className={`pointer-events-none absolute inset-x-6 bottom-[9svh] text-center md:inset-x-auto md:bottom-auto md:w-[24vw] ${
                i % 2 === 0
                  ? "md:left-[6vw] md:top-[24svh] md:text-left"
                  : "md:right-[6vw] md:top-[52svh] md:text-right"
              }`}
            >
              <p className="display text-[22vw] leading-[0.8] md:text-[11vw]">
                {note.big}
                {note.unit && <span className="ml-2 text-[0.3em] italic tracking-normal">{note.unit}</span>}
              </p>
              <p className="mx-auto mt-4 max-w-[17rem] text-sm leading-relaxed md:mx-0 md:mt-6 md:inline-block md:text-base">
                {note.small}
              </p>
            </motion.div>
          ))}

          {/* And then the only question left. */}
          <motion.div
            style={{ opacity: buyOpacity, y: buyY, pointerEvents: buyEvents }}
            className="absolute inset-x-0 bottom-[max(1.5rem,env(safe-area-inset-bottom))] flex flex-col items-center px-5 text-center"
          >
            <p className="label text-gold">{status ?? "Fall 2026"}</p>
            <h1 className="display mt-3 text-[11vw] md:text-6xl">
              <em>{product.name}</em>
            </h1>
            <p className="mt-3 text-base tabular-nums">{money(product.price)}</p>
            <p className="label mt-6 text-mute">Your size (EU)</p>
            <div className="mt-3 flex flex-wrap justify-center gap-2">
              {product.sizes.map((s) => (
                <button
                  key={s.size}
                  disabled={!s.inStock}
                  onClick={() => add(product.slug, s.size)}
                  className="h-12 w-12 border border-line text-sm tabular-nums transition-colors duration-500 hover:border-fg hover:bg-fg hover:text-bg disabled:border-transparent disabled:line-through disabled:opacity-30"
                >
                  {s.size}
                </button>
              ))}
            </div>
            <Link href={`/product/${product.slug}`} className="label link-line mt-6">
              See every detail
            </Link>
          </motion.div>

          <motion.div
            aria-hidden
            style={{ scaleY: p }}
            className="absolute right-3 top-[20svh] h-[60svh] w-px origin-top bg-gold md:right-6"
          />
        </div>
      </div>
      <div className="relative bg-bg">{children}</div>
    </>
  );
}
