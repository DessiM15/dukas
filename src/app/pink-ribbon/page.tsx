import type { Metadata } from "next";
import Image from "next/image";
import { Drift, Reveal } from "@/components/Motion";

export const metadata: Metadata = {
  title: "Pink Ribbon",
  description: "The Pink Ribbon bracelet, designed by Dukas for the Estée Lauder Companies breast cancer campaign since 2005.",
};

export default function PinkRibbon() {
  return (
    <div className="chapter-light">
      <section className="overflow-hidden px-6 pb-20 pt-32 text-center md:pt-44">
        <p className="label">Dukas for the Estée Lauder Companies</p>
        <Drift from={30} to={-30} className="mx-auto mt-10 w-[min(84vw,34rem)]">
          <div className="relative aspect-square overflow-hidden">
            <Image src="/story/pr-3.jpg" alt="The Pink Ribbon bracelet, engraved Dukas for Estée Lauder" fill priority sizes="(min-width:768px) 34rem, 84vw" className="object-cover" />
          </div>
        </Drift>
        <h1 className="display relative z-10 -mt-[0.4em] text-[clamp(3.6rem,16vw,14rem)] leading-[0.82]">
          Pink <em>Ribbon</em>
        </h1>
      </section>

      <section className="mx-auto max-w-2xl px-6 pb-24 text-center">
        <Reveal>
          <p className="display text-[clamp(1.7rem,4.4vw,2.8rem)] leading-[1.15]">
            In 2005 Estée Lauder asked Dukas for one accessory to carry its fight against breast cancer.{" "}
            <em>He has designed it every year since.</em>
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-10 leading-relaxed text-mute">
            It was the first time Estée Lauder had worked with a Greek designer. The bracelet is designed by Dukas, made
            in Greece, and signed by both houses. In October 2005 twenty thousand pieces sold in the first two weeks,
            and more than €50,000 went to Alma Zois, the association of women with breast cancer. Each year the concept
            changes. The colour does not.
          </p>
        </Reveal>
      </section>

      <section className="mx-auto grid max-w-6xl grid-cols-2 gap-3 px-3 pb-24 md:grid-cols-4 md:gap-5 md:px-10">
        {["/story/pr-2.jpg", "/story/pr-4.jpg", "/story/pr-5.jpg", "/story/pr-1.jpg"].map((src, i) => (
          <Reveal key={src} delay={i * 0.08} className={i % 2 ? "md:mt-16" : ""}>
            <div className="relative aspect-square overflow-hidden">
              <Image src={src} alt="" fill sizes="(min-width:768px) 25vw, 50vw" className="object-cover" />
            </div>
          </Reveal>
        ))}
      </section>

      <section className="mx-auto max-w-4xl px-6 pb-32 text-center md:pb-44">
        <Reveal>
          <p className="label">New York, June 2011</p>
          <blockquote className="display mt-8 text-[clamp(2.2rem,7vw,5.5rem)]">
            “Remember, with each bracelet you design, <em>human lives are saved.</em>”
          </blockquote>
          <p className="label mt-8">Evelyn H. Lauder, to Dukas</p>
          <p className="mx-auto mt-10 max-w-xl leading-relaxed text-mute">
            The two campaign ambassadors met at the Estée Lauder headquarters, where Dukas presented that year’s
            bracelets and visited the Evelyn H. Lauder Breast Center. To date the campaign has funded more than three
            thousand free mammograms throughout Greece.
          </p>
        </Reveal>
      </section>
    </div>
  );
}
