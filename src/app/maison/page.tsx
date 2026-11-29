import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Drift, ParallaxImage, Reveal } from "@/components/Motion";

export const metadata: Metadata = {
  title: "The Maison",
  description: "Doukas Chatzidoukas founded DUKAS in Athens in 2003. Every pair has been made in Greece since.",
};

const CHAPTERS = [
  {
    year: "2003",
    title: "Athens, then Rome",
    text: "Doukas Chatzidoukas, known as Dukas, founds the house and shows a first collection of shoes and accessories: ready-to-wear with the nerve of couture. The same year the Camera Nazionale della Moda Italiana invites him to Alta Moda in Rome. Vogue Italia calls him a “subversive fetishist”. L’Eclaireur in Paris and Luisa Via Roma in Florence take the collection.",
    image: "/editorial/designer-1.jpg",
    alt: "Doukas Chatzidoukas",
  },
  {
    year: "2004",
    title: "The Olympic sandal",
    text: "For the Athens Games, Swarovski commissions a couture sandal in leather, plexiglass and crystal mesh, drawn with the Greek meander. It has stood in the Swarovski museum in Austria ever since, signed Dukas, Made in Hellas. Olympic medallist Niki Xanthou is the face of its campaign.",
    image: "/editorial/showroom-2.jpg",
    alt: "The Dukas showroom",
  },
  {
    year: "2005",
    title: "A bracelet for Estée Lauder",
    text: "Estée Lauder asks Dukas to design the Pink Ribbon bracelet for its breast cancer campaign, the first time the house works with a Greek designer. He designs a new one every year for eighteen years. The campaign has funded more than three thousand free mammograms across Greece.",
    image: "/story/pr-2.jpg",
    alt: "The Pink Ribbon bracelet by Dukas for Estée Lauder",
    href: "/pink-ribbon",
    link: "The Pink Ribbon",
  },
  {
    year: "2008",
    title: "Paris",
    text: "Dukas begins presenting at Paris Fashion Week. Jennifer Lopez, Rihanna and Fergie are among those who have asked for his designs, for the stage and for the camera.",
    image: "/editorial/tall-boots.jpg",
    alt: "Amour Panthère over-the-knee boots",
  },
];

export default function Maison() {
  return (
    <>
      <section className="chapter-dark relative h-[100svh] overflow-hidden">
        <ParallaxImage
          src="/editorial/showroom-1.jpg"
          alt="The Dukas showroom in Athens"
          sizes="100vw"
          priority
          strength={10}
          className="!absolute inset-0"
          imgClassName="opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0c0b0a]/60 via-transparent to-[#0c0b0a]" />
        <div className="relative flex h-full flex-col items-center justify-end px-6 pb-[12svh] text-center">
          <p className="label text-gold">Since 2003 · Athens</p>
          <h1 className="display mt-6 text-[clamp(4rem,17vw,15rem)] leading-[0.82]">
            The <em>Maison</em>
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-28 text-center md:py-40">
        <Reveal>
          <p className="display text-[clamp(1.9rem,5vw,3.4rem)] leading-[1.12]">
            Twenty-three years. One designer. <em>Every pair made in Greece.</em>
          </p>
        </Reveal>
      </section>

      {CHAPTERS.map((chapter, i) => (
        <section key={chapter.year} className="relative overflow-hidden px-6 pb-28 md:pb-44">
          <div className="mx-auto max-w-6xl">
            <Drift from={50} to={-50}>
              <p
                className={`display text-[clamp(6rem,30vw,26rem)] leading-[0.75] text-line ${i % 2 ? "text-right" : "text-left"}`}
                aria-hidden
              >
                {chapter.year}
              </p>
            </Drift>
            <div className={`relative z-10 -mt-[10vw] flex flex-col items-center gap-10 md:-mt-[9vw] md:flex-row md:gap-16 ${i % 2 ? "" : "md:flex-row-reverse"}`}>
              <div className={`relative aspect-[3/4] w-[min(70vw,24rem)] shrink-0 overflow-hidden ${chapter.image.startsWith("/story") ? "tile" : ""}`}>
                <Image src={chapter.image} alt={chapter.alt} fill sizes="(min-width:768px) 24rem, 70vw" className="object-cover" />
              </div>
              <Reveal className="max-w-md text-center md:text-left">
                <p className="label text-gold">{chapter.year}</p>
                <h2 className="display mt-4 text-4xl md:text-6xl">
                  <em>{chapter.title}</em>
                </h2>
                <p className="mt-6 leading-relaxed text-mute">{chapter.text}</p>
                {chapter.href && (
                  <Link href={chapter.href} className="label link-line mt-6">
                    {chapter.link}
                  </Link>
                )}
              </Reveal>
            </div>
          </div>
        </section>
      ))}

      <section className="chapter-dark relative overflow-hidden px-6 py-32 text-center md:py-48">
        <Reveal>
          <p className="label text-gold">Today</p>
          <h2 className="display mx-auto mt-6 max-w-5xl text-[clamp(2.8rem,9vw,8rem)]">
            Exclusively made <em>in Hellas.</em>
          </h2>
          <p className="mx-auto mt-8 max-w-md leading-relaxed text-mute">
            From the first collection to this one, every Dukas piece carries the same signature.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link href="/collection/amour" className="btn">
              Discover Amour
            </Link>
            <Link href="/appointment" className="btn btn-ghost">
              Visit the Salon
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
