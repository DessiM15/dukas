"use client";

import Image from "next/image";
import Link from "next/link";
import { inCollection } from "@/lib/catalog";
import { Drift, ParallaxImage, Reveal } from "../Motion";
import { ProductCard } from "../ProductCard";

const HOUSES = [
  {
    href: "/collection/amour",
    title: "Amour",
    note: "Fall 2026",
    image: "/editorial/tall-boots.jpg",
  },
  {
    href: "/collection/bridal",
    title: "Ivoire",
    note: "Bridal",
    image: "/editorial/look-04.jpg",
  },
  {
    href: "/collection/special-order",
    title: "Special Order",
    note: "Made for you",
    image: "/editorial/pumps.jpg",
  },
];

/* Everything below the opening, shared by both homepage concepts. */
export function HomeLower() {
  const edit = inCollection("amour").filter((p) => !p.soldOut);

  return (
    <>
      {/* ── The collections: three doors, nothing else ── */}
      <section className="px-3 pb-6 pt-24 md:px-6 md:pt-36" aria-labelledby="houses">
        <Reveal className="mb-10 text-center md:mb-16">
          <p className="label text-gold">The collections</p>
          <h2 id="houses" className="display mt-5 text-[clamp(2.6rem,8vw,6rem)]">
            Three ways <em>in.</em>
          </h2>
        </Reveal>

        {/* Phone: one wide door, then two side by side. No sideways scrolling. */}
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
          {HOUSES.map((house, i) => (
            <Reveal key={house.href} delay={i * 0.12} className={i === 0 ? "col-span-2 md:col-span-1" : ""}>
              <Link href={house.href} className="group relative block overflow-hidden">
                <div className={`relative ${i === 0 ? "aspect-[4/5] md:aspect-[3/4]" : "aspect-[3/4]"} ${i === 1 ? "md:mt-16" : ""}`}>
                  <Image
                    src={house.image}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 33vw, 80vw"
                    className="object-cover transition-transform duration-[1800ms] ease-lux group-hover:scale-[1.06]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-4 text-center text-[#f3ede4] md:p-9">
                    <p className="label">{house.note}</p>
                    <p
                      className={`display mt-3 transition-[font-style] group-hover:italic md:text-5xl lg:text-6xl ${i === 0 ? "text-5xl" : "text-[1.7rem]"}`}
                    >
                      {house.title}
                    </p>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── The edit: shop without leaving the page ── */}
      <section className="pb-24 pt-24 md:pb-36 md:pt-36" aria-labelledby="edit">
        <Reveal className="mb-10 flex flex-col items-center px-6 text-center md:mb-14">
          <p className="label text-gold">Fall 2026</p>
          <h2 id="edit" className="display mt-5 text-[clamp(2.6rem,8vw,6rem)]">
            <em>Amour,</em> in full.
          </h2>
          <p className="mt-5 max-w-md text-mute">Choose your size on the photograph. It goes straight to your bag.</p>
        </Reveal>

        {/* Phone: a grid of six and one button to the rest. */}
        <div className="px-3 md:hidden">
          <div className="grid grid-cols-2 gap-x-3 gap-y-10">
            {edit.slice(0, 6).map((product) => (
              <ProductCard key={product.slug} product={product} sizes="50vw" />
            ))}
          </div>
          <Link href="/collection/amour" className="btn btn-ghost mt-10 w-full">
            View all fourteen
          </Link>
        </div>

        <div className="no-scrollbar hidden snap-x snap-proximity gap-5 overflow-x-auto px-10 md:flex">
          {edit.map((product) => (
            <div key={product.slug} className="w-[62vw] shrink-0 snap-start sm:w-[40vw] lg:w-[23vw]">
              <ProductCard product={product} sizes="(min-width: 1024px) 23vw, (min-width: 640px) 40vw, 62vw" />
            </div>
          ))}
          <Link
            href="/collection/amour"
            className="flex w-[62vw] shrink-0 snap-start flex-col items-center justify-center border border-line text-center sm:w-[40vw] lg:w-[23vw]"
          >
            <span className="display text-4xl italic">All fourteen</span>
            <span className="label link-line mt-5">View the collection</span>
          </Link>
        </div>
      </section>

      {/* ── The Maison: the story told in one breath ── */}
      <section className="chapter-dark relative min-h-[120svh] overflow-hidden" aria-labelledby="maison">
        <ParallaxImage
          src="/editorial/designer-2.jpg"
          alt="Doukas Chatzidoukas in the Athens showroom"
          sizes="100vw"
          strength={12}
          className="!absolute inset-0"
          imgClassName="object-[50%_30%] opacity-70 md:opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0c0b0a] via-[#0c0b0a]/10 via-30% to-[#0c0b0a] to-75% md:via-transparent md:via-50% md:to-100%" />
        <div className="relative mx-auto flex min-h-[120svh] max-w-5xl flex-col items-center justify-end px-6 pb-20 pt-32 text-center md:justify-center md:py-32">
          <Reveal>
            <p className="label text-gold">Vogue Italia, 2003</p>
            <blockquote id="maison" className="display mt-8 text-[clamp(2.8rem,10vw,8.5rem)]">
              “A subversive <em>fetishist.</em>”
            </blockquote>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mx-auto mt-10 max-w-xl text-lg leading-relaxed text-mute">
              Doukas Chatzidoukas founded the house in Athens in 2003. Rome invited him that same year. Paris followed.
              A sandal he made for the 2004 Olympic Games still stands in the Swarovski museum. Every pair has been
              made in Greece, from the first to this one.
            </p>
            <Link href="/maison" className="btn btn-ghost mt-10">
              The Maison
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ── Bridal: the one chapter in daylight ── */}
      <section className="chapter-light relative overflow-hidden py-28 md:py-44" aria-labelledby="bridal">
        <div className="mx-auto grid max-w-7xl grid-cols-12 items-center gap-3 px-4 md:gap-6 md:px-10">
          <Drift from={80} to={-40} className="col-span-5 md:col-span-3">
            <div className="relative aspect-[3/4]">
              <Image src="/editorial/look-05.jpg" alt="" fill sizes="(min-width:768px) 25vw, 42vw" className="object-cover" />
            </div>
          </Drift>
          <Drift from={-20} to={20} className="col-span-7 md:col-span-6">
            <div className="relative aspect-[3/4]">
              <Image
                src="/editorial/look-00.jpg"
                alt="Ivoire bridal pump with satin ribbon"
                fill
                sizes="(min-width:768px) 50vw, 58vw"
                className="object-cover"
              />
            </div>
          </Drift>
          <Drift from={140} to={-120} className="col-span-12 hidden md:col-span-3 md:block">
            <div className="relative aspect-[3/4]">
              <Image src="/editorial/look-08.jpg" alt="" fill sizes="25vw" className="object-cover" />
            </div>
          </Drift>
        </div>
        <Reveal className="relative z-10 -mt-[9vw] px-6 text-center md:-mt-[7vw]">
          <h2 id="bridal" className="display text-[clamp(4.5rem,21vw,19rem)] leading-[0.8]">
            <em>Ivoire</em>
          </h2>
          <p className="label mt-8">The bridal collection</p>
          <p className="mx-auto mt-5 max-w-md text-mute">
            Ivoire, powder and light gold. Nineteen pairs for the walk you will remember.
          </p>
          <Link href="/collection/bridal" className="btn mt-9">
            Discover Bridal
          </Link>
        </Reveal>
      </section>

      {/* ── The Salon ── */}
      <section className="chapter-dark relative overflow-hidden" aria-labelledby="salon">
        <div className="grid md:min-h-[100svh] md:grid-cols-12">
          <ParallaxImage
            src="/editorial/showroom-1.jpg"
            alt="The Dukas showroom in Athens"
            sizes="(min-width:768px) 58vw, 100vw"
            className="aspect-[4/5] md:col-span-7 md:aspect-auto"
          />
          <div className="flex flex-col items-center justify-center px-6 py-24 text-center md:col-span-5 md:px-12">
            <Reveal>
              <p className="label text-gold">By appointment only</p>
              <h2 id="salon" className="display mt-6 text-[clamp(3rem,9vw,6rem)]">
                The <em>Salon</em>
              </h2>
              <p className="mx-auto mt-8 max-w-xs leading-relaxed text-mute">
                Vasileos Konstantinou Avenue 26, Athens.
                <br />
                Seven hundred metres from Evangelismos station.
              </p>
              <Link href="/appointment" className="btn btn-ghost mt-10">
                Request an appointment
              </Link>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
