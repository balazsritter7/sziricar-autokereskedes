"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getBrowserSupabase } from "@/lib/supabase-browser";

export default function AdminHomePage() {
  const [vehicles, setVehicles] = useState<number | null>(null);
  const [fresh, setFresh] = useState<number | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const supabase = getBrowserSupabase();
    if (!supabase) return;
    let active = true;
    void (async () => {
      const [vehicleResult, inquiryResult] = await Promise.all([
        supabase.from("vehicles").select("id", { count: "exact", head: true }),
        supabase.from("inquiries").select("id", { count: "exact", head: true }).eq("status", "new"),
      ]);
      if (!active) return;
      if (vehicleResult.error || inquiryResult.error) {
        setError("Az összesítő most nem tölthető be.");
        return;
      }
      setVehicles(vehicleResult.count ?? 0);
      setFresh(inquiryResult.count ?? 0);
    })();
    return () => {
      active = false;
    };
  }, []);

  return (
    <div>
      <h1 className="font-serif text-5xl">Áttekintés</h1>
      {error ? <p className="mt-4 text-rose">{error}</p> : null}
      <ul className="mt-8 grid gap-4 md:grid-cols-2">
        <li className="border border-line p-6">
          <p className="text-sm text-metal">Járművek</p>
          <p className="mt-2 font-serif text-4xl">{vehicles ?? "…"}</p>
          <Link href="/admin/jarmuvek" className="mt-4 inline-flex min-h-11 items-center underline">Kezelés</Link>
        </li>
        <li className="border border-line p-6">
          <p className="text-sm text-metal">Új érdeklődések</p>
          <p className="mt-2 font-serif text-4xl">{fresh ?? "…"}</p>
          <Link href="/admin/erdeklodesek" className="mt-4 inline-flex min-h-11 items-center underline">Megnyitás</Link>
        </li>
      </ul>
    </div>
  );
}
