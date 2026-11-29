import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Motion";

export const metadata: Metadata = {
  title: "Estée Lauder × Dukas",
  description: "A limited edition bag collection designed by Dukas exclusively for Estée Lauder.",
};

const BAGS = [
  { src: "/story/el-1.jpg", name: "Crossbody Vanity Bag" },
  { src: "/story/el-2.jpg", name: "Crossbody Mini & Travel Bag" },
];

export default function EsteeLauder() {
  return (
    <div className="chapter-dark">
      <section className="px-6 pb-16 pt-36 text-center md:pt-48">
        <p className="label text-gold">Limited edition</p>
        <h1 className="display mt-6 text-[clamp(3rem,12vw,10rem)] leading-[0.86]">
          Estée Lauder <em className="text-gold">×</em> Dukas
        </h1>
      </section>

      <section className="mx-auto max-w-3xl px-6 pb-24 text-center">
        <Reveal>
          <blockquote className="display text-[clamp(1.6rem,4.2vw,2.6rem)] leading-[1.18]">
            “The creation of a luxurious Limited Edition Bag Collection exclusively for Estée Lauder, crafted from Eco
            Skin and inspired by Black Truffle, has been both a design challenge and a unique collaboration.{" "}
            <em>I hope you appreciate its elegance and refinement in every moment, all year round.</em>”
          </blockquote>
          <p className="label mt-8 text-gold">Dukas</p>
        </Reveal>
      </section>

      <section className="mx-auto grid max-w-6xl gap-4 px-3 pb-32 md:grid-cols-2 md:gap-6 md:px-10 md:pb-44">
        {BAGS.map((bag, i) => (
          <Reveal key={bag.src} delay={i * 0.12} className={i ? "md:mt-24" : ""}>
            <div className="relative aspect-square overflow-hidden">
              <Image src={bag.src} alt={bag.name} fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover" />
            </div>
            <p className="display mt-5 text-center text-3xl italic">{bag.name}</p>
          </Reveal>
        ))}
        <div className="pt-10 text-center md:col-span-2">
          <Link href="/appointment" className="btn btn-ghost">
            Enquire at the Salon
          </Link>
        </div>
      </section>
    </div>
  );
}
