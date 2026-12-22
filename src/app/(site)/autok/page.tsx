import type { Metadata } from "next";
import { DemoBanner } from "@/components/demo-banner";
import { InventoryBrowser } from "@/components/inventory-browser";
import { isDemoMode } from "@/config/site";
import { getPublicVehicles } from "@/lib/vehicles";

export const metadata: Metadata = {
  title: "Autókínálat",
  description:
    "Autókínálat a pécsi Sziricar Autókereskedelmi Kft.-nél. Szűrés márka, modell, ár, évjárat, futásteljesítmény, üzemanyag és sebességváltó szerint.",
  alternates: { canonical: "/autok" },
};

export default async function InventoryPage() {
  const { vehicles } = await getPublicVehicles();
  const showDemo = isDemoMode() || vehicles.some((vehicle) => vehicle.isDemo);

  return (
    <div className="mx-auto max-w-[1440px] px-5 py-12 md:px-10 md:py-16">
      <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-metal">Pécs</p>
          <h1 className="mt-3 font-serif text-5xl leading-none md:text-7xl">Autókínálat</h1>
        </div>
        <p className="max-w-md text-muted">Válogasson márka, modell, ár, évjárat, futásteljesítmény, üzemanyag és sebességváltó szerint.</p>
      </div>
      {showDemo ? <DemoBanner className="mb-8" /> : null}
      <InventoryBrowser vehicles={vehicles} />
    </div>
  );
}
