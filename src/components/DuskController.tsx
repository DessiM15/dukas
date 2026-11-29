"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useStore } from "./Store";

/* Day into Night: the page background travels from ivory daylight to night as
   the reader scrolls, and the text colour flips once the ground is dark enough
   to carry it. In the Noir mood this component does nothing. */

const STOPS: [number, [number, number, number]][] = [
  [0.0, [242, 236, 227]], // ivory
  [0.22, [236, 222, 207]], // late afternoon
  [0.38, [203, 160, 137]], // sunset
  [0.5, [112, 70, 68]], // dusk
  [0.62, [38, 24, 28]], // last light
  [0.74, [12, 11, 10]], // night
  [1.0, [12, 11, 10]],
];

const FLIP_AT = 0.44;

function colourAt(t: number) {
  for (let i = 1; i < STOPS.length; i++) {
    const [t1, c1] = STOPS[i];
    const [t0, c0] = STOPS[i - 1];
    if (t <= t1) {
      const k = (t - t0) / (t1 - t0);
      return c0.map((v, j) => Math.round(v + (c1[j] - v) * k));
    }
  }
  return STOPS[STOPS.length - 1][1];
}

export function DuskController() {
  const { mood } = useStore();
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    const reset = () => {
      root.style.removeProperty("--bg");
      root.style.removeProperty("--fg");
    };
    if (mood !== "dusk") {
      reset();
      return;
    }

    let frame = 0;
    const apply = () => {
      frame = 0;
      const range = root.scrollHeight - window.innerHeight;
      const t = range > 40 ? Math.min(1, Math.max(0, window.scrollY / range)) : 0;
      const [r, g, b] = colourAt(t);
      root.style.setProperty("--bg", `rgb(${r} ${g} ${b})`);
      root.style.setProperty("--fg", t < FLIP_AT ? "#15120f" : "#efe8dd");
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(apply);
    };

    apply();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    // Page height settles after images load.
    const observer = new ResizeObserver(onScroll);
    observer.observe(document.body);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      observer.disconnect();
      if (frame) cancelAnimationFrame(frame);
      reset();
    };
  }, [mood, pathname]);

  return null;
}
