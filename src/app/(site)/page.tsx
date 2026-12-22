import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/config/site";
import { dealerJsonLd } from "@/lib/jsonld";
import { getPublicVehicles } from "@/lib/vehicles";
import { Featured } from "@/components/featured";
import { Hero } from "@/components/hero";
import { Journey } from "@/components/journey";
import { JsonLd } from "@/components/json-ld";
import { MapEmbed } from "@/components/map-embed";
import { Reveal } from "@/components/reveal";
import { Services } from "@/components/services";

export const metadata: Metadata = {
  title: { absolute: "Sziricar Autókereskedelmi Kft. | Autókereskedés Pécs" },
  alternates: { canonical: "/" },
};

export default async function HomePage() {
  const { vehicles } = await getPublicVehicles();

  return (
    <>
      <Hero />
      <Featured vehicles={vehicles.slice(0, 4)} />
      <Services />
      <section className="border-t border-line">
        <div className="mx-auto grid max-w-[1440px] gap-10 px-5 py-20 md:px-10 md:py-28 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <h2 className="font-serif text-4xl leading-tight md:text-6xl">Pécsi autókereskedés, 2021 óta.</h2>
          </Reveal>
          <Reveal className="lg:col-span-5">
            <p className="text-lg leading-8 text-muted">
              A {site.name} székhelye {site.addressLine}. Személygépjárművek értékesítésével foglalkozunk, személyes
              megtekintéssel és egyeztetéssel.
            </p>
            <Link href="/rolunk" className="mt-6 inline-flex min-h-11 items-center underline decoration-metal underline-offset-4">
              Rólunk
            </Link>
          </Reveal>
        </div>
      </section>
      <Journey />
      <section className="border-t border-line">
        <div className="mx-auto grid max-w-[1440px] gap-10 px-5 py-20 md:px-10 md:py-28 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="font-serif text-4xl md:text-6xl">Beszéljük meg személyesen.</h2>
            <p className="mt-4 text-muted">{site.addressLine}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/autok" className="lift inline-flex min-h-11 items-center justify-center bg-paper px-6 text-sm text-obsidian">
                Autókínálat megtekintése
              </Link>
              <Link href="/kapcsolat" className="lift inline-flex min-h-11 items-center justify-center border border-paper/40 px-6 text-sm">
                Kapcsolatfelvétel
              </Link>
            </div>
          </div>
          <div className="lg:col-span-7">
            <MapEmbed />
          </div>
        </div>
      </section>
      <JsonLd data={dealerJsonLd()} />
    </>
  );
}
