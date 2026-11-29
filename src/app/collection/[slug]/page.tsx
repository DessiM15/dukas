import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { collectionBySlug, collections, inCollection } from "@/lib/catalog";
import { CollectionGrid } from "@/components/CollectionGrid";
import { Drift, Reveal } from "@/components/Motion";

export function generateStaticParams() {
  return collections.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/collection/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const meta = collectionBySlug(slug);
  return meta ? { title: `${meta.title} · ${meta.kicker}`, description: meta.line } : {};
}

const BREAKS: Record<string, string | undefined> = {
  amour: "/editorial/pumps.jpg",
  bridal: "/editorial/look-02.jpg",
  all: "/editorial/strappy.jpg",
};

export default async function CollectionPage({ params }: PageProps<"/collection/[slug]">) {
  const { slug } = await params;
  const meta = collectionBySlug(slug);
  if (!meta) notFound();
  const items = inCollection(slug);

  return (
    <>
      <section className={`${meta.light ? "chapter-light" : ""} overflow-hidden pb-16 pt-28 text-center md:pb-24 md:pt-36`}>
        <Reveal>
          <p className="label text-gold">{meta.kicker}</p>
        </Reveal>
        <Drift from={30} to={-30} className="mx-auto mt-8 w-[min(78vw,30rem)]">
          <div className={`relative aspect-[3/4] overflow-hidden ${meta.image.startsWith("/products") ? "tile" : ""}`}>
            <Image src={meta.image} alt="" fill priority sizes="(min-width: 768px) 30rem, 78vw" className="object-cover" />
          </div>
        </Drift>
        <h1 className="display relative z-10 -mt-[0.42em] px-4 text-[clamp(4rem,19vw,17rem)] leading-[0.82]">
          <em>{meta.title}</em>
        </h1>
        <Reveal delay={0.15}>
          <p className="mx-auto mt-8 max-w-md px-6 text-lg leading-relaxed text-mute">{meta.line}</p>
        </Reveal>
      </section>

      {slug === "special-order" && (
        <section className="mx-auto grid max-w-5xl gap-10 px-6 pb-20 text-center md:grid-cols-3 md:gap-8">
          {[
            ["You choose", "The style and your size. For colour, leather or heel, write to the Salon first."],
            ["Athens makes", "Your pair is made to order and reaches you in four to eight weeks, by DHL Express."],
            ["It is yours", "Made for you alone, so a Special Order cannot be returned or exchanged unless it is faulty."],
          ].map(([title, text], i) => (
            <Reveal key={title} delay={i * 0.1}>
              <p className="display text-3xl italic">{title}</p>
              <p className="mx-auto mt-4 max-w-[17rem] text-sm leading-relaxed text-mute">{text}</p>
            </Reveal>
          ))}
        </section>
      )}

      <CollectionGrid products={items} breakImage={BREAKS[slug]} />
    </>
  );
}
