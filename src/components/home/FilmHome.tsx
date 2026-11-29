"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { bySlug } from "@/lib/catalog";
import { Logo } from "../Logo";
import { useStore } from "../Store";

/* THE FILM
   Six full-screen scenes. Each one rises over the last like a curtain and the
   page settles on it, so every stop is a poster: one shoe, one line, one way in. */

type Scene = {
  id: string;
  image: string;
  /** width ÷ height of the photograph */
  ratio: number;
  tone: "dark" | "light";
  first: string;
  second: string;
  line: string;
  href: string;
  product?: string;
  focus?: string;
};

const SCENES: Record<string, Scene> = {
  danser: {
    id: "danser",
    image: "/editorial/strappy.jpg",
    ratio: 3 / 4,
    tone: "dark",
    first: "Amour",
    second: "Danser",
    line: "Patent, platform, and a ribbon you tie yourself.",
    href: "/product/amour-danser",
    product: "amour-danser",
  },
  panthere: {
    id: "panthere",
    image: "/editorial/tall-boots.jpg",
    ratio: 1086 / 1408,
    tone: "dark",
    first: "Panthère",
    second: "over the knee",
    line: "Stretch suede, a gold zip from heel to thigh.",
    href: "/product/amour-panthere-boots",
    product: "amour-panthere-boots",
  },
  decollete: {
    id: "decollete",
    image: "/editorial/pumps.jpg",
    ratio: 1101 / 1428,
    tone: "dark",
    first: "Amour",
    second: "Décolleté",
    line: "The pump, cut lower. Edged in gold.",
    href: "/product/amour-decollete",
    product: "amour-decollete",
  },
  sensuelle: {
    id: "sensuelle",
    image: "/products/amour-sensuelle/01.jpg",
    ratio: 1,
    tone: "dark",
    first: "Amour",
    second: "Sensuelle",
    line: "Lace over suede. One hundred and twenty millimetres.",
    href: "/product/amour-sensuelle",
    product: "amour-sensuelle",
  },
  tuxedo: {
    id: "tuxedo",
    image: "/editorial/short-boots.jpg",
    ratio: 3 / 4,
    tone: "dark",
    first: "Tuxedo",
    second: "by day",
    line: "The flat boot, laced in velvet.",
    href: "/product/flat-boots-animalier",
    product: "flat-boots-animalier",
  },
  ivoire: {
    id: "ivoire",
    image: "/editorial/look-00.jpg",
    ratio: 3 / 4,
    tone: "light",
    first: "Ivoire",
    second: "the bridal collection",
    line: "For the walk you will remember.",
    href: "/collection/bridal",
  },
};

/* Noir opens at night and lets Bridal be the single break of light.
   Day into Night runs the same scenes from morning to midnight. */
const ORDER = {
  noir: ["danser", "panthere", "decollete", "sensuelle", "ivoire", "tuxedo"],
  dusk: ["ivoire", "tuxedo", "decollete", "sensuelle", "danser", "panthere"],
} as const;

const NUMERALS = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"];

function SceneView({
  scene,
  index,
  total,
  progress,
}: {
  scene: Scene;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const reduce = useReducedMotion();
  const { money } = useStore();
  // -1 while waiting below, 0 when it fills the screen, 1 once the next scene covers it.
  const local = useTransform(progress, (v) => v * (total - 1) - index);
  const imageY = useTransform(local, [-1, 0, 1], ["16%", "0%", "-7%"]);
  const imageScale = useTransform(local, [-1, 0, 1], [1.14, 1, 1.08]);
  const shade = useTransform(local, [0, 1], [0, 0.65]);
  const firstX = useTransform(local, [-1, 0, 1], ["-10vw", "0vw", "5vw"]);
  const secondX = useTransform(local, [-1, 0, 1], ["10vw", "0vw", "-5vw"]);
  const textOpacity = useTransform(local, [-0.6, -0.1, 0.5, 0.9], [0, 1, 1, 0]);

  const product = scene.product ? bySlug(scene.product) : undefined;
  const ink = scene.tone === "light" ? "#15120f" : "#f3ede4";
  const opener = index === 0;

  return (
    <section
      className="sticky top-0 h-svh overflow-hidden"
      style={{ color: ink, background: scene.tone === "light" ? "#ead6c6" : "#2c2b2e" }}
      aria-label={`${scene.first} ${scene.second}`}
    >
      {/* Wide screens: the photograph keeps its true size and dissolves into a
          soft copy of itself, so nothing is stretched past its quality. */}
      <Image
        src={scene.image}
        alt=""
        fill
        sizes="40vw"
        className="hidden scale-125 object-cover blur-3xl md:block"
        aria-hidden
      />

      <motion.div
        style={{ ["--w" as string]: `${scene.ratio * 100}svh`, ...(reduce ? {} : { y: imageY, scale: imageScale }) }}
        className="absolute inset-0 md:inset-y-0 md:left-1/2 md:right-auto md:w-[var(--w)] md:-translate-x-1/2 md:feather-x"
      >
        <Image
          src={scene.image}
          alt={product ? product.name : "Dukas bridal sandal"}
          fill
          priority={index < 2}
          sizes="(min-width: 768px) 80svh, 100vw"
          className="object-cover"
          style={{ objectPosition: scene.focus ?? "50% 50%" }}
        />
      </motion.div>

      {/* Ground the type. */}
      <div
        className="absolute inset-0"
        style={{
          background:
            scene.tone === "light"
              ? "linear-gradient(180deg, rgba(241,221,208,.35) 0%, transparent 30%, transparent 60%, rgba(241,221,208,.75) 100%)"
              : "linear-gradient(180deg, rgba(12,11,10,.5) 0%, transparent 28%, transparent 55%, rgba(12,11,10,.8) 100%)",
        }}
      />

      <motion.div style={{ opacity: reduce ? 1 : textOpacity }} className="absolute inset-0">
        {opener && (
          <div className="absolute inset-x-0 top-[17svh] flex flex-col items-center px-6 md:top-[13svh]">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.6, delay: 0.2, ease: [0.22, 0.8, 0.2, 1] }}
              className="w-[82vw] max-w-[1100px]"
            >
              <Logo className="w-full" />
            </motion.div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.4, delay: 1 }}
              className="label mt-6"
            >
              Fall 2026 · Made in Hellas
            </motion.p>
          </div>
        )}

        {/* Two words set against each other across the frame. */}
        <div className={`absolute inset-x-0 bottom-[19svh] px-5 text-center md:inset-0 md:px-0 md:text-left ${opener ? "md:hidden" : ""}`}>
          <motion.p
            style={reduce ? undefined : { x: firstX }}
            className="display text-[19vw] md:absolute md:left-[5vw] md:top-[20svh] md:text-[12.5vw]"
          >
            {scene.first}
          </motion.p>
          <motion.p
            style={reduce ? undefined : { x: secondX }}
            className={`display italic md:absolute md:bottom-[22svh] md:right-[5vw] ${
              scene.second.length > 11 ? "text-[9.5vw] md:text-[6.2vw]" : "text-[19vw] md:text-[12.5vw]"
            }`}
          >
            {scene.second}
          </motion.p>
        </div>

        <div className="absolute inset-x-0 bottom-0 grid grid-cols-[auto_1fr_auto] items-end gap-4 px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] md:px-10 md:pb-9">
          <p className="label tabular-nums">
            {NUMERALS[index]} <span className="opacity-50">/ {NUMERALS[total - 1]}</span>
          </p>
          <div className="text-center">
            <p className="mx-auto hidden max-w-sm text-sm md:block">{scene.line}</p>
            <Link href={scene.href} className="label link-line mt-3 inline-block">
              {product ? (
                <>
                  {opener && <span className="hidden md:inline">{product.name} · </span>}
                  Discover · {money(product.price)}
                </>
              ) : (
                "Enter the collection"
              )}
            </Link>
          </div>
          <p className="label">{opener ? "Scroll" : <span aria-hidden>&nbsp;</span>}</p>
        </div>
      </motion.div>

      {/* The scene dims as the next one rises over it. */}
      <motion.div style={{ opacity: shade }} className="pointer-events-none absolute inset-0 bg-black" />
    </section>
  );
}

export function FilmHome({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { mood } = useStore();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const scenes = ORDER[mood].map((id) => SCENES[id]);

  // The page settles on each scene, then scrolls freely once the film has ended.
  useEffect(() => {
    const root = document.documentElement;
    const update = () => {
      const el = ref.current;
      if (!el) return;
      root.classList.toggle("film", window.scrollY < el.offsetTop + el.offsetHeight - 4);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      root.classList.remove("film");
    };
  }, []);

  return (
    <>
      <div ref={ref} className="relative" style={{ height: `${scenes.length * 100}svh` }}>
        {/* Resting points, one per scene. */}
        {scenes.map((s, i) => (
          <div
            key={`stop-${s.id}`}
            aria-hidden
            className="pointer-events-none absolute inset-x-0 h-svh snap-start"
            style={{ top: `${i * 100}svh` }}
          />
        ))}
        {scenes.map((s, i) => (
          <SceneView key={s.id} scene={s} index={i} total={scenes.length} progress={scrollYProgress} />
        ))}
      </div>
      <div className="relative snap-start bg-bg">{children}</div>
    </>
  );
}
