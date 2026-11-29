"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Logo } from "./Logo";
import { useStore } from "./Store";

const NAV = [
  { href: "/collection/amour", label: "Amour", note: "Fall 2026", image: "/editorial/strappy.jpg" },
  { href: "/collection/bridal", label: "Ivoire", note: "Bridal", image: "/editorial/look-00.jpg" },
  { href: "/collection/special-order", label: "Special Order", note: "Made for you", image: "/editorial/pumps.jpg" },
  { href: "/maison", label: "The Maison", note: "Since 2003", image: "/editorial/designer-1.jpg" },
  { href: "/appointment", label: "The Salon", note: "By appointment", image: "/editorial/showroom-1.jpg" },
];

/* Always in view on wide screens, so any page is one click from any other. */
const QUICK = [
  { href: "/collection/amour", label: "Amour" },
  { href: "/collection/bridal", label: "Bridal" },
  { href: "/collection/special-order", label: "Special Order" },
  { href: "/maison", label: "Maison" },
];

const MINOR = [
  { href: "/", label: "Home" },
  { href: "/collection/all", label: "Everything" },
  { href: "/collection/archive", label: "Archive" },
  { href: "/estee-lauder", label: "Estée Lauder × Dukas" },
  { href: "/pink-ribbon", label: "Pink Ribbon" },
  { href: "/care", label: "Client Care" },
];

export function Header() {
  const pathname = usePathname();
  const { count, setBagOpen, currency, setCurrency, ready } = useStore();
  const [menuOpen, setMenuOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [atTop, setAtTop] = useState(true);
  const [hover, setHover] = useState(0);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setAtTop(y < 24);
      // Step out of the way going down, return the moment the reader turns back.
      if (Math.abs(y - last) > 6) {
        setHidden(y > last && y > 160);
        last = y;
      }
    };
    // Read the starting position on the next frame (the page may load already scrolled).
    const first = requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(first);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const checkout = pathname.startsWith("/checkout");
  // Pages that open on a daylight chapter need dark lettering until the header gains its own ground.
  const lightTop = ["/collection/bridal", "/pink-ribbon"].includes(pathname) && atTop && !menuOpen;
  // Likewise, pages that open on a night chapter need light lettering in the Day into Night mood.
  const darkTop = ["/maison", "/appointment", "/estee-lauder"].includes(pathname) && atTop;
  // Only the two homepages let the header step aside; everywhere else it stays put.
  const home = pathname === "/" || pathname === "/monument";

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-[transform,background-color] duration-700 ease-lux ${
          hidden && home && !menuOpen ? "-translate-y-full" : "translate-y-0"
        } ${checkout ? "chapter-paper" : atTop || menuOpen ? "bg-transparent" : "bg-bg/80 backdrop-blur-md"} ${
          lightTop ? "text-ink" : menuOpen || darkTop ? "text-[#efe8dd]" : ""
        }`}
      >
        <div className="grid h-16 grid-cols-[1fr_auto_1fr] items-center px-5 md:h-20 md:px-10">
          <div className="flex items-center">
            {!checkout && (
              <button
                onClick={() => setMenuOpen((v) => !v)}
                aria-expanded={menuOpen}
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                className="group -ml-2 flex h-11 items-center gap-3 px-2"
              >
                <span className="relative block h-2.5 w-7">
                  <span
                    className={`absolute left-0 top-0 h-px w-full bg-current transition-transform duration-500 ease-lux ${menuOpen ? "translate-y-[5px] rotate-45" : ""}`}
                  />
                  <span
                    className={`absolute bottom-0 left-0 h-px bg-current transition-all duration-500 ease-lux ${menuOpen ? "w-full -translate-y-[4px] -rotate-45" : "w-4 group-hover:w-full"}`}
                  />
                </span>
                <span className="label hidden md:inline">{menuOpen ? "Close" : "Menu"}</span>
              </button>
            )}
            {!checkout && !menuOpen && (
              <nav aria-label="Quick links" className="ml-6 hidden items-center gap-6 xl:flex">
                {QUICK.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={pathname === item.href ? "page" : undefined}
                    className={`label transition-opacity duration-300 hover:opacity-100 ${pathname === item.href ? "opacity-100" : "opacity-60"}`}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            )}
          </div>

          <Link href="/" aria-label="DUKAS home" className="block" onClick={() => setMenuOpen(false)}>
            <Logo className="h-[15px] w-auto md:h-[18px]" />
          </Link>

          <div className="flex items-center justify-end gap-5 md:gap-8">
            <button
              onClick={() => setCurrency(currency === "EUR" ? "USD" : "EUR")}
              className="label hidden h-11 items-center gap-1.5 sm:flex"
              aria-label={`Currency: ${currency}. Switch to ${currency === "EUR" ? "US dollars" : "euros"}`}
            >
              <span className={currency === "EUR" ? "" : "opacity-40"}>EUR</span>
              <span className="opacity-40">/</span>
              <span className={currency === "USD" ? "" : "opacity-40"}>USD</span>
            </button>
            {!checkout && (
              <button onClick={() => setBagOpen(true)} className="label -mr-2 flex h-11 items-center px-2">
                Bag<span className="ml-1.5 tabular-nums">({ready ? count : 0})</span>
              </button>
            )}
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            key="menu"
            aria-label="Main"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.9, ease: [0.22, 0.8, 0.2, 1] }}
            className="chapter-dark fixed inset-0 z-30 overflow-y-auto"
          >
            {/* The photograph behind the list follows the link under the cursor. */}
            <div className="pointer-events-none absolute inset-0 hidden md:block">
              {NAV.map((item, i) => (
                <Image
                  key={item.href}
                  src={item.image}
                  alt=""
                  fill
                  sizes="100vw"
                  className={`object-cover transition-opacity duration-1000 ease-lux ${hover === i ? "opacity-30" : "opacity-0"}`}
                />
              ))}
              <div className="absolute inset-0 bg-gradient-to-b from-[#0c0b0a]/70 via-transparent to-[#0c0b0a]" />
            </div>

            <div className="relative flex min-h-full flex-col items-center justify-center px-6 pb-16 pt-28 text-center">
              <ul className="space-y-1 md:space-y-2">
                {NAV.map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25 + i * 0.07, duration: 0.9, ease: [0.22, 0.8, 0.2, 1] }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      onMouseEnter={() => setHover(i)}
                      onFocus={() => setHover(i)}
                      className="group inline-flex items-baseline gap-4 py-1"
                    >
                      <span className="display text-[clamp(2.6rem,9vw,6.5rem)] transition-[letter-spacing,font-style] duration-700 ease-lux group-hover:italic">
                        {item.label}
                      </span>
                      <span className="label hidden text-gold md:inline">{item.note}</span>
                    </Link>
                  </motion.li>
                ))}
              </ul>

              <motion.ul
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8, duration: 0.8 }}
                className="mt-12 flex max-w-xl flex-wrap justify-center gap-x-8 gap-y-4"
              >
                {MINOR.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className="label link-line text-mute hover:text-fg"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </motion.ul>

              <button
                onClick={() => setCurrency(currency === "EUR" ? "USD" : "EUR")}
                className="label mt-10 text-mute sm:hidden"
              >
                Currency: {currency} — change
              </button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
