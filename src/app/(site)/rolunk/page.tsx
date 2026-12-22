import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/config/site";
import { journeySteps } from "@/data/journey";

export const metadata: Metadata = {
  title: "Rólunk",
  description: "A Sziricar Autókereskedelmi Kft. pécsi autókereskedés, alapítva 2021 márciusában. Székhely: 7626 Pécs, Csillag utca 28.",
  alternates: { canonical: "/rolunk" },
};

const facts = [
  ["Cégnév", site.name],
  ["Székhely", site.addressLine],
  ["Alapítás", site.establishedLabel],
  ["Cégjegyzékszám", site.companyNumber],
  ["Adószám", site.taxNumber],
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-[1440px] px-5 py-12 md:px-10 md:py-16">
      <p className="text-xs uppercase tracking-[0.22em] text-metal">{site.establishedLabel}</p>
      <div className="mt-4 grid gap-8 lg:grid-cols-12">
        <h1 className="max-w-full font-serif text-[clamp(2.5rem,8vw,4.75rem)] leading-[0.95] lg:col-span-7">{site.name}</h1>
        <p className="text-lg leading-8 text-muted lg:col-span-5 lg:pt-4">
          Pécsi autókereskedés. A társaság 2021 márciusában alakult, székhelye a {site.addressLine} alatt van, Baranya vármegyében.
        </p>
      </div>
      <figure className="mt-12">
        <div className="relative aspect-[3/2] w-full overflow-hidden bg-graphite lg:aspect-[16/8]">
          <Image src="/images/about.jpg" alt="Fekete Range Rover egy sötét garázs előtt. Illusztráció, nem a telephely." fill sizes="(min-width: 1024px) 90vw, 100vw" className="object-cover" />
        </div>
        <figcaption className="mt-3 text-sm text-muted">Illusztráció. A kép nem a telephelyet ábrázolja.</figcaption>
      </figure>
      <div className="mt-16 grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="font-serif text-4xl">A kereskedés</h2>
          <p className="mt-4 text-lg leading-8 text-muted">
            Személygépjárművek értékesítésével foglalkozunk. A közzétett hirdetések a weboldalon böngészhetők. A megtekintés a
            telephelyen, előzetes egyeztetés után történik. A vásárlás részleteit személyesen beszéljük meg.
          </p>
          <Link href="/autok" className="mt-6 inline-flex min-h-11 items-center underline">Autókínálat</Link>
        </div>
        <dl className="lg:col-span-7">
          {facts.map(([label, value]) => (
            <div key={label} className="grid gap-1 border-t border-line py-4 md:grid-cols-12">
              <dt className="text-sm text-metal md:col-span-4">{label}</dt>
              <dd className="md:col-span-8">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="mt-16 border-t border-line pt-12">
        <h2 className="font-serif text-4xl">A vásárlás menete</h2>
        <ol className="mt-8 max-w-3xl">
          {journeySteps.map((step) => (
            <li key={step.n} className="border-b border-line py-5">
              <p className="text-sm text-metal">{step.n}</p>
              <h3 className="mt-1 font-serif text-2xl">{step.title}</h3>
              <p className="mt-2 text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
        <Link href="/#vasarlas-menete" className="mt-6 inline-flex min-h-11 items-center underline">Ugrás a menethez a főoldalon</Link>
      </div>
    </div>
  );
}
