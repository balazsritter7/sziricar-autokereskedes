import Link from "next/link";
import { site } from "@/config/site";
import { formatHuf, formatKm } from "@/lib/format";
import type { Vehicle } from "@/lib/types";
import { DemoBanner } from "@/components/demo-banner";
import { Reveal } from "@/components/reveal";
import { VehiclePhoto } from "@/components/vehicle-photo";

export function Featured({ vehicles }: { vehicles: Vehicle[] }) {
  if (vehicles.length === 0) {
    return (
      <section className="mx-auto max-w-[1440px] px-5 py-20 md:px-10">
        <h2 className="font-serif text-4xl">Kínálat</h2>
        <p className="mt-4 max-w-xl text-lg leading-8 text-muted">A járművek feltöltése folyamatban van.</p>
        <Link href="/kapcsolat" className="mt-6 inline-flex min-h-11 items-center underline">Kapcsolatfelvétel</Link>
      </section>
    );
  }

  const [feature, ...rest] = vehicles;
  const rows = rest.slice(0, 3);
  const allDemo = vehicles.every((vehicle) => vehicle.isDemo);

  return (
    <section className="mx-auto max-w-[1440px] px-5 py-20 md:px-10 md:py-28">
      <Reveal>
        <p className="text-xs uppercase tracking-[0.22em] text-metal">{allDemo ? "Demó" : "Kínálat"}</p>
        <div className="mt-4 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 className="max-w-xl font-serif text-4xl leading-tight md:text-6xl">{allDemo ? "Így jelennek meg a járművek." : "Aktuális autók."}</h2>
          <Link href="/autok" className="inline-flex min-h-11 items-center text-sm underline decoration-metal underline-offset-4">Teljes kínálat</Link>
        </div>
        {allDemo ? <DemoBanner className="mt-8" /> : null}
      </Reveal>
      {feature ? (
        <article className="mt-12 grid items-end gap-8 lg:grid-cols-12">
          <Link href={`/autok/${feature.slug}`} className="media-zoom lg:col-span-7">
            <VehiclePhoto src={feature.images[0]?.src} alt={feature.images[0]?.alt || `${feature.make} ${feature.model}`} sizes="(min-width: 1024px) 58vw, 100vw" className="aspect-[16/10] w-full" />
          </Link>
          <div className="lg:col-span-5 lg:pb-4">
            {feature.isDemo ? <p className="text-sm leading-6">{site.demoNotice}</p> : null}
            <h3 className="mt-3 font-serif text-4xl md:text-5xl">
              <Link href={`/autok/${feature.slug}`} className="inline-flex min-h-11 items-center">
                {feature.make} {feature.model}
              </Link>
            </h3>
            <p className="mt-4 text-muted">{feature.year} · {formatKm(feature.mileageKm)} · {feature.fuel}</p>
            <p className="mt-6 font-serif text-3xl">{formatHuf(feature.priceHuf)}</p>
            <Link href={`/autok/${feature.slug}`} className="mt-6 inline-flex min-h-11 items-center text-sm underline">Részletek</Link>
          </div>
        </article>
      ) : null}
      <ul className="mt-8 border-t border-line">
        {rows.map((vehicle) => (
          <li key={vehicle.id} className="border-b border-line">
            <Link href={`/autok/${vehicle.slug}`} className="grid items-center gap-5 py-5 md:grid-cols-12">
              <VehiclePhoto src={vehicle.images[0]?.src} alt={vehicle.images[0]?.alt || `${vehicle.make} ${vehicle.model}`} sizes="(min-width: 768px) 24vw, 100vw" className="media-zoom aspect-[3/2] md:col-span-4" />
              <div className="md:col-span-5">
                {vehicle.isDemo ? <p className="text-sm">{site.demoNotice}</p> : null}
                <h3 className="mt-1 font-serif text-3xl">{vehicle.make} {vehicle.model}</h3>
                <p className="mt-2 text-sm text-muted">{vehicle.year} · {formatKm(vehicle.mileageKm)}</p>
              </div>
              <div className="md:col-span-3 md:text-right">
                <p className="font-serif text-2xl">{formatHuf(vehicle.priceHuf)}</p>
                {vehicle.sold ? <p className="mt-2 text-sm">Eladva</p> : null}
                <span className="mt-2 inline-flex min-h-11 items-center text-sm underline">Részletek</span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
