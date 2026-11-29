"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Logo } from "./Logo";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/collection/amour", label: "Amour" },
  { href: "/collection/bridal", label: "Bridal" },
  { href: "/collection/special-order", label: "Special Order" },
  { href: "/collection/archive", label: "Archive" },
  { href: "/maison", label: "The Maison" },
  { href: "/appointment", label: "The Salon" },
  { href: "/care", label: "Client Care" },
];

const SOCIAL = [
  { href: "https://www.instagram.com/dukascomgr", label: "Instagram" },
  { href: "https://www.facebook.com/dukas.com.gr", label: "Facebook" },
  { href: "https://www.youtube.com/dukascomgr", label: "YouTube" },
];

export function Footer() {
  const pathname = usePathname();
  const [joined, setJoined] = useState(false);

  if (pathname.startsWith("/checkout")) return null;

  return (
    <footer className="chapter-dark relative overflow-hidden">
      <div className="mx-auto max-w-3xl px-6 pb-16 pt-24 text-center md:pt-36">
        <p className="label text-gold">Correspondence</p>
        <h2 className="display mt-6 text-[clamp(2.4rem,7vw,4.5rem)]">
          Be the first <em>to know.</em>
        </h2>
        {joined ? (
          <p className="mt-10 text-mute" role="status">
            Thank you. We will write when there is something worth saying.
          </p>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setJoined(true);
            }}
            className="mx-auto mt-10 flex max-w-md items-end gap-4"
          >
            <label className="flex-1 text-left">
              <span className="sr-only">Email address</span>
              <input type="email" required placeholder="Your email" autoComplete="email" className="field" />
            </label>
            <button type="submit" className="label link-line pb-4">
              Join
            </button>
          </form>
        )}
      </div>

      <div className="px-6 md:px-10">
        <ul className="flex flex-wrap justify-center gap-x-8 gap-y-4 border-t border-line pt-10">
          {LINKS.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="label link-line">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="mx-auto mt-12 grid max-w-5xl gap-10 text-center text-sm leading-relaxed text-mute md:grid-cols-3">
          <p>
            Vasileos Konstantinou Avenue 26
            <br />
            116 35 Athens, Greece
            <br />
            <a href="tel:+302107258937" className="link-line mt-2 text-fg">
              +30 210 7258937
            </a>
          </p>
          <p>
            DHL Express, insured and signed for.
            <br />
            Greece, Europe and the United States.
            <br />
            Card, Klarna, IRIS and bank wire.
          </p>
          <p className="flex flex-col items-center gap-2">
            {SOCIAL.map((s) => (
              <a key={s.href} href={s.href} target="_blank" rel="noreferrer" className="link-line text-fg">
                {s.label}
              </a>
            ))}
          </p>
        </div>
      </div>

      <div className="mt-20 px-4 md:px-8">
        <Logo className="w-full opacity-[0.09]" title="" />
      </div>
      <div className="flex flex-col items-center justify-between gap-2 px-6 py-6 text-center md:flex-row md:px-10">
        <p className="label text-mute">Exclusively made in Hellas · Since 2003</p>
        <p className="label text-mute">Concept redesign · Not the official store</p>
        <p className="label text-mute">
          Site by{" "}
          <a
            href="https://smartscaleagent.com/portfolio"
            target="_blank"
            rel="noopener"
            className="link-line text-fg"
          >
            Smart Scale LLC
          </a>
        </p>
      </div>
    </footer>
  );
}
