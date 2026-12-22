import type { Metadata } from "next";
import { site } from "@/config/site";
import { LegalNote } from "@/components/legal-note";

export const metadata: Metadata = {
  title: "Adatkezelési tájékoztató",
  description: "Adatkezelési tájékoztató minta a Sziricar Autókereskedelmi Kft. kapcsolatfelvételi űrlapjához.",
  alternates: { canonical: "/adatkezeles" },
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-12 md:px-10 md:py-16">
      <h1 className="font-serif text-5xl leading-tight">Adatkezelési tájékoztató</h1>
      <div className="mt-6"><LegalNote /></div>
      <div className="mt-8 space-y-6 text-lg leading-8 text-muted">
        <p>Adatkezelő: {site.name}, székhely: {site.addressLine}. Cégjegyzékszám: {site.companyNumber}. Adószám: {site.taxNumber}.</p>
        <p>A kapcsolatfelvételi űrlapon a név, az e-mail-cím, a telefonszám, ha megadja, az üzenet és a kiválasztott jármű azonosítója kerül rögzítésre. A cél a megkeresés megválaszolása.</p>
        <p>A jogalapot és a megőrzés idejét a közzététel előtt jogásszal kell véglegesíteni. Addig az érdeklődéseket csak a válaszadáshoz szükséges időre indokolt megőrizni.</p>
        <p>Az érintett tájékoztatást, helyesbítést, törlést és az adatkezelés korlátozását kérheti az adatkezelőtől, a végleges elérhetőségek megadása után. Panasszal a Nemzeti Adatvédelmi és Információszabadság Hatósághoz lehet fordulni.</p>
        <p>Jelenleg megjelenített telefon: {site.phoneDisplay}. E-mail: {site.email}. Ezek a végleges elérhetőség megadásáig helyőrzők.</p>
      </div>
    </div>
  );
}
