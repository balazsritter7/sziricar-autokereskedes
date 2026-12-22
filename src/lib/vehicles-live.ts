import "server-only";

import { createClient } from "@supabase/supabase-js";
import { mapVehicleRow, visibleVehicles } from "@/lib/vehicle-map";

export async function fetchLiveVehicles() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return [];

  const supabase = createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  const { data, error } = await supabase
    .from("vehicles")
    .select("*, vehicle_images(*)")
    .eq("published", true)
    .or("sold.eq.false,hide_when_sold.eq.false")
    .order("make", { ascending: true });

  if (error) throw new Error(error.message);

  return visibleVehicles((data ?? []).map((row) => mapVehicleRow(row as Parameters<typeof mapVehicleRow>[0])));
}
