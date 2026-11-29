"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useStore } from "./Store";

/* Review tool for comparing directions. Not part of the design: remove this
   component from layout.tsx before the site is presented. */
export function ReviewSwitch() {
  const { mood, setMood } = useStore();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const onHome = pathname === "/" || pathname === "/monument";

  const chip = (active: boolean) =>
    `px-3 py-2 text-[10px] uppercase tracking-[0.2em] transition-colors ${
      active ? "bg-[#c9a961] text-[#0c0b0a]" : "text-white/70 hover:text-white"
    }`;

  return (
    <div className="fixed left-0 top-[42%] z-[45] flex items-start font-sans">
      <button
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex items-center gap-2 border border-l-0 border-white/20 bg-[#0c0b0a]/90 px-1.5 py-3 text-[9px] uppercase tracking-[0.25em] text-white/80 backdrop-blur [writing-mode:vertical-rl]"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#c9a961]" />
        {open ? "Close" : "Review"}
      </button>
      {open && (
        <div className="ml-2 w-64 space-y-3 border border-white/15 bg-[#0c0b0a]/95 p-4 text-white shadow-2xl backdrop-blur">
          <div>
            <p className="mb-2 text-[10px] uppercase tracking-[0.25em] text-white/50">Mood</p>
            <div className="flex border border-white/15">
              <button className={`flex-1 ${chip(mood === "noir")}`} onClick={() => setMood("noir")}>
                Noir
              </button>
              <button className={`flex-1 ${chip(mood === "dusk")}`} onClick={() => setMood("dusk")}>
                Day into night
              </button>
            </div>
          </div>
          <div>
            <p className="mb-2 text-[10px] uppercase tracking-[0.25em] text-white/50">Homepage</p>
            <div className="flex border border-white/15">
              <Link href="/" className={`flex-1 text-center ${chip(pathname === "/")}`}>
                The film
              </Link>
              <Link href="/monument" className={`flex-1 text-center ${chip(pathname === "/monument")}`}>
                The monument
              </Link>
            </div>
            {!onHome && <p className="mt-2 text-[10px] leading-relaxed text-white/45">Opens that homepage.</p>}
          </div>
        </div>
      )}
    </div>
  );
}
