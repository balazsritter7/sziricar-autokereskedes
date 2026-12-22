import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isDialablePhone, phoneHref, site } from "@/config/site";
import { dealerJsonLd, vehicleJsonLd } from "@/lib/jsonld";
import { formatHuf, formatKm } from "@/lib/format";
import { getPublicVehicle, getPublicVehicles } from "@/lib/vehicles";
import { DemoBanner } from "@/components/demo-banner";
import { Gallery } from "@/components/gallery";
import { InquiryForm } from "@/components/inquiry-form";
import { JsonLd } from "@/components/json-ld";

export const dynamicParams = false;

export async function generateStaticParams() {
  const { vehicles } = await getPublicVehicles();
  return vehicles.map((vehicle) => ({ slug: vehicle.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const { vehicle } = await getPublicVehicle(slug);
  if (!vehicle) return { title: "Az oldal nem található" };
  const title = `${vehicle.make} ${vehicle.model}`;
  return {
    title,
    description: vehicle.description,
    alternates: { canonical: `/autok/${vehicle.slug}` },
    openGraph: {
      title,
      description: vehicle.description,
      images: vehicle.images[0] ? [{ url: vehicle.images[0].src, alt: vehicle.images[0].alt }] : undefined,
    },
  };
}

export default async function VehiclePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { vehicle } = await getPublicVehicle(slug);
  if (!vehicle) notFound();

  const name = `${vehicle.make} ${vehicle.model}`;
  const facts = [
    ["Évjárat", String(vehicle.year)],
    ["Futásteljesítmény", formatKm(vehicle.mileageKm)],
    ["Üzemanyag", vehicle.fuel],
    ["Sebességváltó", vehicle.gearbox],
    ["Teljesítmény", vehicle.powerKw ? `${vehicle.powerKw} kW` : ""],
  ].filter(([, value]) => value);

  const rows = [
    ["Márka", vehicle.make],
    ["Modell", vehicle.model],
    ["Szín", vehicle.color],
    ["Kivitel", vehicle.bodyType],
    ["Hajtás", vehicle.drivetrain],
    ["Ajtók", vehicle.doors ? String(vehicle.doors) : ""],
    ["Ár", formatHuf(vehicle.priceHuf)],
    ["Állapot", vehicle.isDemo ? "Demó hirdetés" : vehicle.sold ? "Eladva" : "Megtekinthető"],
  ].filter(([, value]) => value);

  return (
    <article className="mx-auto max-w-[1440px] px-5 py-10 md:px-10 md:py-14">
      <nav aria-label="Morzsa">
        <Link href="/autok" className="inline-flex min-h-11 items-center text-sm text-muted">Autókínálat</Link>
      </nav>
      {vehicle.isDemo ? <DemoBanner className="mt-4" /> : null}
      <div className="mt-6 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-metal">{vehicle.bodyType || vehicle.year}</p>
          <h1 className="mt-3 font-serif text-5xl leading-none md:text-7xl">{name}</h1>
        </div>
        <p className="font-serif text-4xl">{formatHuf(vehicle.priceHuf)}</p>
      </div>
      {vehicle.sold ? <p className="mt-4 inline-flex min-h-11 items-center border border-paper px-3">Eladva</p> : null}
      <div className="mt-8">
        <Gallery images={vehicle.images} title={name} />
      </div>
      <dl className="mt-10 grid grid-cols-2 border-y border-line md:grid-cols-5">
        {facts.map(([label, value]) => (
          <div key={label} className="border-b border-line px-2 py-5 md:border-b-0 md:px-4">
            <dt className="text-xs uppercase tracking-[0.16em] text-metal">{label}</dt>
            <dd className="mt-2 text-lg">{value}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-12 grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <h2 className="font-serif text-3xl">Leírás</h2>
          <p className="mt-4 max-w-xl text-lg leading-8 text-muted">{vehicle.description}</p>
        </div>
        <div className="lg:col-span-6">
          <h2 className="font-serif text-3xl">Adatok</h2>
          <table className="mt-4 w-full text-left">
            <caption className="sr-only">{name} műszaki adatai</caption>
            <tbody>
              {rows.map(([label, value]) => (
                <tr key={label} className="border-b border-line">
                  <th scope="row" className="py-3 pr-4 font-normal text-muted">{label}</th>
                  <td className="py-3">{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div className="mt-16 grid gap-12 border-t border-line pt-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="font-serif text-4xl">Érdeklődés</h2>
          <p className="mt-4 text-muted">Írjon erről a járműről, vagy hívjon, amint a telefonszám elérhető.</p>
          <a href={phoneHref()} data-dialing={isDialablePhone() ? "true" : "false"} className="lift mt-6 inline-flex min-h-11 flex-col justify-center border border-paper/40 px-5 py-2">
            <span>Telefonos érdeklődés</span>
            <span className="text-sm text-muted">{site.phoneDisplay}</span>
          </a>
        </div>
        <div className="lg:col-span-7">
          <InquiryForm vehicleId={vehicle.id} vehicleLabel={name} />
        </div>
      </div>
      <JsonLd data={dealerJsonLd()} />
      <JsonLd data={vehicleJsonLd(vehicle)} />
    </article>
  );
}
