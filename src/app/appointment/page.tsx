import type { Metadata } from "next";
import { ParallaxImage } from "@/components/Motion";
import { AppointmentForm } from "@/components/AppointmentForm";

export const metadata: Metadata = {
  title: "The Salon",
  description: "The DUKAS showroom in Athens receives clients by appointment only.",
};

const MAP =
  "https://www.google.com/maps/dir//Leof.+Vasileos+Konstantinou+26+Athina+116+35/@37.9715562,23.7427395,17z";

export default function Appointment() {
  return (
    <>
      <section className="chapter-dark relative h-[78svh] overflow-hidden">
        <ParallaxImage
          src="/editorial/showroom-3.jpg"
          alt="Inside the Dukas showroom"
          sizes="100vw"
          priority
          className="!absolute inset-0"
          imgClassName="opacity-65"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0c0b0a]/50 via-transparent to-[#0c0b0a]" />
        <div className="relative flex h-full flex-col items-center justify-end px-6 pb-14 text-center">
          <p className="label text-gold">By appointment only</p>
          <h1 className="display mt-5 text-[clamp(4rem,16vw,13rem)] leading-[0.82]">
            The <em>Salon</em>
          </h1>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-16 px-6 py-24 md:grid-cols-2 md:gap-24 md:py-36">
        <div className="text-center md:text-left">
          <p className="display text-4xl italic md:text-5xl">Athens</p>
          <p className="mt-6 leading-relaxed text-mute">
            Vasileos Konstantinou Avenue 26
            <br />
            116 35 Athens, Greece
            <br />
            700 m from Evangelismos metro, Rizari exit
          </p>
          <a href={MAP} target="_blank" rel="noreferrer" className="label link-line mt-5">
            Directions
          </a>

          <p className="label mt-12 text-gold">Hours</p>
          <p className="mt-4 leading-relaxed text-mute">
            Monday to Friday, 10:00 to 20:00
            <br />
            Saturday, 11:00 to 15:00
          </p>

          <p className="label mt-12 text-gold">Telephone</p>
          <a href="tel:+302107258937" className="display link-line mt-4 text-3xl">
            +30 210 7258937
          </a>
        </div>

        <AppointmentForm />
      </section>
    </>
  );
}
