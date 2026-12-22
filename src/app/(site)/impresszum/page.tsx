import type { Metadata } from "next";
import { site } from "@/config/site";
import { LegalNote } from "@/components/legal-note";

export const metadata: Metadata = {
  title: "Impresszum",
  description: "Impresszum: Sziricar Autókereskedelmi Kft., 7626 Pécs, Csillag utca 28.",
  alternates: { canonical: "/impresszum" },
};

export default function ImpresszumPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-12 md:px-10 md:py-16">
      <h1 className="font-serif text-5xl">Impresszum</h1>
      <div className="mt-6"><LegalNote /></div>
      <dl className="mt-8">
        {[
          ["Szolgáltató", site.name],
          ["Székhely", site.addressLine],
          ["Cégjegyzékszám", site.companyNumber],
          ["Adószám", site.taxNumber],
          ["Alapítás", site.establishedLabel],
          ["Telefon", site.phoneDisplay],
          ["E-mail", site.email],
          ["Nyitvatartás", site.hours],
        ].map(([label, value]) => (
          <div key={label} className="grid gap-1 border-t border-line py-4 md:grid-cols-3">
            <dt className="text-metal">{label}</dt>
            <dd className="md:col-span-2">{value}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-8 text-lg leading-8 text-muted">A tárhelyszolgáltató adatait az élesítéskor kell feltüntetni. A telefonszám és az e-mail a végleges adat megadásáig helyőrző.</p>
    </div>
  );
}
