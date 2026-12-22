import type { Metadata } from "next";
import { LegalNote } from "@/components/legal-note";

export const metadata: Metadata = {
  title: "Süti tájékoztató",
  description: "Süti tájékoztató minta a Sziricar Autókereskedelmi Kft. weboldalához.",
  alternates: { canonical: "/sutik" },
};

export default function CookiesPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-12 md:px-10 md:py-16">
      <h1 className="font-serif text-5xl">Süti tájékoztató</h1>
      <div className="mt-6"><LegalNote /></div>
      <div className="mt-8 space-y-6 text-lg leading-8 text-muted">
        <p>A weboldal a süti sávban adott választást a böngésző localStorage tárolójában jegyzi meg, sziricar-cookie-consent néven. Ez a választás megjegyzéséhez kell, hogy a sáv ne jelenjen meg újra minden oldalon.</p>
        <p>Analitikai, hirdetési vagy közösségi süti jelenleg nincs telepítve. Ha később ilyen kerül az oldalra, ezt a tájékoztatót előtte frissíteni kell, és a nem szükséges sütikhez külön hozzájárulás kell.</p>
        <p>Az adminisztrációs felület bejelentkezése, ha a Supabase be van állítva, a munkamenetet a böngészőben tárolja. Ezt csak az tudja használni, aki admin fiókkal belép.</p>
        <p>A tárolt választás a böngésző adataival törölhető. Ezután a süti sáv ismét megjelenik.</p>
      </div>
    </div>
  );
}
