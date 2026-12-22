"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { site } from "@/config/site";
import { formatHuf, formatKm } from "@/lib/format";
import { FUELS, GEARBOXES, type Vehicle } from "@/lib/types";
import { VehiclePhoto } from "@/components/vehicle-photo";

type SortKey = "default" | "price-asc" | "price-desc" | "year-desc" | "km-asc" | "make-asc";

const fieldClass = "h-12 w-full border-b border-line bg-transparent px-1 text-paper";

export function InventoryBrowser({ vehicles }: { vehicles: Vehicle[] }) {
  const [query, setQuery] = useState("");
  const [make, setMake] = useState("");
  const [model, setModel] = useState("");
  const [fuel, setFuel] = useState("");
  const [gearbox, setGearbox] = useState("");
  const [priceMin, setPriceMin] = useState("");
  const [priceMax, setPriceMax] = useState("");
  const [yearMin, setYearMin] = useState("");
  const [yearMax, setYearMax] = useState("");
  const [kmMin, setKmMin] = useState("");
  const [kmMax, setKmMax] = useState("");
  const [sort, setSort] = useState<SortKey>("default");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const makes = useMemo(() => [...new Set(vehicles.map((vehicle) => vehicle.make))].sort((a, b) => a.localeCompare(b, "hu")), [vehicles]);
  const models = useMemo(() => {
    const pool = make ? vehicles.filter((vehicle) => vehicle.make === make) : vehicles;
    return [...new Set(pool.map((vehicle) => vehicle.model))].sort((a, b) => a.localeCompare(b, "hu"));
  }, [vehicles, make]);

  const results = useMemo(() => {
    const text = query.trim().toLocaleLowerCase("hu-HU");
    const filtered = vehicles.filter((vehicle) => {
      const haystack = `${vehicle.make} ${vehicle.model} ${vehicle.year} ${vehicle.fuel} ${vehicle.color}`.toLocaleLowerCase("hu-HU");
      if (text && !haystack.includes(text)) return false;
      if (make && vehicle.make !== make) return false;
      if (model && vehicle.model !== model) return false;
      if (fuel && vehicle.fuel !== fuel) return false;
      if (gearbox && vehicle.gearbox !== gearbox) return false;
      if (!inRange(vehicle.priceHuf, priceMin, priceMax)) return false;
      if (!inRange(vehicle.year, yearMin, yearMax)) return false;
      if (!inRange(vehicle.mileageKm, kmMin, kmMax)) return false;
      return true;
    });
    const sorted = [...filtered];
    sorted.sort((a, b) => {
      if (sort === "price-asc") return a.priceHuf - b.priceHuf;
      if (sort === "price-desc") return b.priceHuf - a.priceHuf;
      if (sort === "year-desc") return b.year - a.year;
      if (sort === "km-asc") return a.mileageKm - b.mileageKm;
      if (sort === "make-asc") return `${a.make} ${a.model}`.localeCompare(`${b.make} ${b.model}`, "hu");
      return 0;
    });
    return sorted;
  }, [vehicles, query, make, model, fuel, gearbox, priceMin, priceMax, yearMin, yearMax, kmMin, kmMax, sort]);

  function reset() {
    setQuery("");
    setMake("");
    setModel("");
    setFuel("");
    setGearbox("");
    setPriceMin("");
    setPriceMax("");
    setYearMin("");
    setYearMax("");
    setKmMin("");
    setKmMax("");
    setSort("default");
  }

  const demoOnly = results.length === 0 || results.every((vehicle) => vehicle.isDemo);

  return (
    <div className="lg:grid lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-4">
        <button
          type="button"
          className="lift mb-6 inline-flex min-h-11 w-full items-center justify-center border border-paper/40 px-4 text-sm lg:hidden"
          aria-expanded={filtersOpen}
          aria-controls="szuro-panel"
          onClick={() => setFiltersOpen(true)}
        >
          Keresés és szűrők
        </button>
        <form
          id="szuro-panel"
          role={filtersOpen ? "dialog" : undefined}
          aria-modal={filtersOpen ? true : undefined}
          aria-label="Keresés és szűrők"
          className={`${filtersOpen ? "fixed inset-x-0 bottom-0 z-[60] overflow-y-auto bg-obsidian px-5 pb-8 pt-6" : "hidden"} lg:static lg:z-auto lg:block lg:overflow-visible lg:bg-transparent lg:px-0 lg:py-0`}
          style={filtersOpen ? { top: "var(--header-h)" } : undefined}
          onSubmit={(event) => {
            event.preventDefault();
            setFiltersOpen(false);
          }}
        >
          <div className="mb-4 flex items-center justify-between lg:hidden">
            <p className="font-serif text-2xl">Szűrők</p>
            <button type="button" className="inline-flex min-h-11 items-center px-3 text-sm" onClick={() => setFiltersOpen(false)}>
              Bezárás
            </button>
          </div>
          <div className="grid gap-5">
            <Field id="kereses" label="Keresés" value={query} onChange={setQuery} />
            <Select id="marka" label="Márka" value={make} onChange={(value) => { setMake(value); setModel(""); }} options={makes} />
            <Select id="modell" label="Modell" value={model} onChange={setModel} options={models} />
            <div className="grid grid-cols-2 gap-4">
              <Field id="ar-min" label="Ár ettől (Ft)" value={priceMin} onChange={setPriceMin} />
              <Field id="ar-max" label="Ár eddig (Ft)" value={priceMax} onChange={setPriceMax} />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Field id="ev-min" label="Évjárat ettől" value={yearMin} onChange={setYearMin} />
              <Field id="ev-max" label="Évjárat eddig" value={yearMax} onChange={setYearMax} />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Field id="km-min" label="Futásteljesítmény ettől" value={kmMin} onChange={setKmMin} />
              <Field id="km-max" label="Futásteljesítmény eddig" value={kmMax} onChange={setKmMax} />
            </div>
            <Select id="uzemanyag" label="Üzemanyag" value={fuel} onChange={setFuel} options={[...FUELS]} />
            <Select id="valto" label="Sebességváltó" value={gearbox} onChange={setGearbox} options={[...GEARBOXES]} />
            <div>
              <label htmlFor="rendezes" className="mb-2 block text-sm">Rendezés</label>
              <select id="rendezes" value={sort} onChange={(event) => setSort(event.target.value as SortKey)} className={fieldClass}>
                <option value="default">Alapértelmezett</option>
                <option value="price-asc">Ár szerint növekvő</option>
                <option value="price-desc">Ár szerint csökkenő</option>
                <option value="year-desc">Évjárat szerint, újabb elöl</option>
                <option value="km-asc">Futásteljesítmény szerint, kevesebb elöl</option>
                <option value="make-asc">Márka szerint</option>
              </select>
            </div>
            <button type="button" className="inline-flex min-h-11 items-center text-sm underline decoration-metal underline-offset-4" onClick={reset}>
              Szűrők törlése
            </button>
            <button type="submit" className="inline-flex min-h-11 items-center justify-center bg-paper px-4 text-sm text-obsidian lg:hidden">
              Találatok mutatása
            </button>
          </div>
        </form>
      </div>
      <div className="lg:col-span-8">
        <p id="talalatok" data-testid="result-count" aria-live="polite" className="mb-6 text-sm text-muted">
          {results.length} {demoOnly ? "demó hirdetés" : "jármű"}
        </p>
        {results.length === 0 ? (
          <div className="border-t border-line py-10">
            <p>Nincs a szűrésnek megfelelő demó hirdetés.</p>
            <button type="button" className="mt-4 inline-flex min-h-11 items-center underline" onClick={reset}>
              Szűrők törlése
            </button>
          </div>
        ) : (
          <ul className="border-t border-line">
            {results.map((vehicle) => (
              <li key={vehicle.id} className="border-b border-line">
                <article>
                  <Link href={`/autok/${vehicle.slug}`} data-testid="vehicle-card" className="grid gap-5 py-6 md:grid-cols-12 md:items-center">
                    <VehiclePhoto
                      src={vehicle.images[0]?.src}
                      alt={vehicle.images[0]?.alt || `${vehicle.make} ${vehicle.model}`}
                      sizes="(min-width: 768px) 34vw, 100vw"
                      className="media-zoom aspect-[3/2] md:col-span-5"
                    />
                    <div className="md:col-span-7">
                      {vehicle.isDemo ? <p className="text-sm leading-6 text-paper">{site.demoNotice}</p> : null}
                      <h2 className="mt-2 font-serif text-3xl leading-tight">
                        {vehicle.make} {vehicle.model}
                      </h2>
                      <p className="mt-3 text-sm leading-6 text-muted">
                        {vehicle.year} · {formatKm(vehicle.mileageKm)} · {vehicle.fuel} · {vehicle.gearbox}
                      </p>
                      <p className="mt-4 font-serif text-2xl">{formatHuf(vehicle.priceHuf)}</p>
                      <div className="mt-4 flex flex-wrap items-center gap-3">
                        {vehicle.sold ? <span className="inline-flex min-h-11 items-center border border-paper px-3 text-sm">Eladva</span> : null}
                        <span className="inline-flex min-h-11 items-center text-sm underline decoration-metal underline-offset-4">Részletek</span>
                      </div>
                    </div>
                  </Link>
                </article>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

function Field({ id, label, value, onChange }: { id: string; label: string; value: string; onChange: (value: string) => void }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm">{label}</label>
      <input id={id} value={value} onChange={(event) => onChange(event.target.value)} className={fieldClass} />
    </div>
  );
}

function Select({ id, label, value, onChange, options }: { id: string; label: string; value: string; onChange: (value: string) => void; options: string[] }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm">{label}</label>
      <select id={id} value={value} onChange={(event) => onChange(event.target.value)} className={fieldClass}>
        <option value="">Összes</option>
        {options.map((item) => (
          <option key={item} value={item}>{item}</option>
        ))}
      </select>
    </div>
  );
}

function inRange(value: number, min: string, max: string) {
  const low = numberOrNull(min);
  const high = numberOrNull(max);
  if (low != null && value < low) return false;
  if (high != null && value > high) return false;
  return true;
}

function numberOrNull(value: string) {
  const cleaned = value.replace(/\s/g, "");
  if (!cleaned) return null;
  const parsed = Number(cleaned);
  return Number.isFinite(parsed) ? parsed : null;
}
