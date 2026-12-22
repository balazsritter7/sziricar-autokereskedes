import "server-only";

import { isSupabaseConfigured } from "@/lib/supabase-config";
import { demoVehicles, visibleVehicles } from "@/lib/vehicle-map";

export async function getPublicVehicles() {
  if (!isSupabaseConfigured() || process.env.DEMO_STATIC_EXPORT === "1") {
    return { source: "demo" as const, vehicles: visibleVehicles(demoVehicles) };
  }
  const { fetchLiveVehicles } = await import("@/lib/vehicles-live");
  return { source: "live" as const, vehicles: await fetchLiveVehicles() };
}

export async function getPublicVehicle(slug: string) {
  const { vehicles, source } = await getPublicVehicles();
  return { source, vehicle: vehicles.find((item) => item.slug === slug) ?? null };
}
