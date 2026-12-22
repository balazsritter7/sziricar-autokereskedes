"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { formatHuf } from "@/lib/format";
import { getBrowserSupabase } from "@/lib/supabase-browser";

type Row = {
  id: string;
  make: string;
  model: string;
  year: number;
  price_huf: number;
  published: boolean;
  sold: boolean;
  hide_when_sold: boolean;
  is_demo: boolean;
};

export function VehicleList() {
  const [rows, setRows] = useState<Row[]>([]);
  const [error, setError] = useState("");

  async function load() {
    const supabase = getBrowserSupabase();
    if (!supabase) return;
    const { data, error: loadError } = await supabase
      .from("vehicles")
      .select("id, make, model, year, price_huf, published, sold, hide_when_sold, is_demo")
      .order("make", { ascending: true });
    if (loadError) {
      setError("A járművek nem tölthetők be.");
      return;
    }
    setRows((data ?? []) as Row[]);
  }

  useEffect(() => {
    const supabase = getBrowserSupabase();
    if (!supabase) return;
    let active = true;
    void (async () => {
      const { data, error: loadError } = await supabase
        .from("vehicles")
        .select("id, make, model, year, price_huf, published, sold, hide_when_sold, is_demo")
        .order("make", { ascending: true });
      if (!active) return;
      if (loadError) {
        setError("A járművek nem tölthetők be.");
        return;
      }
      setRows((data ?? []) as Row[]);
    })();
    return () => {
      active = false;
    };
  }, []);

  async function patch(id: string, values: Partial<Row>) {
    const supabase = getBrowserSupabase();
    if (!supabase) return;
    const { error: updateError } = await supabase.from("vehicles").update(values).eq("id", id);
    if (updateError) {
      setError("A módosítás nem sikerült.");
      return;
    }
    await load();
  }

  async function remove(row: Row) {
    if (!window.confirm(`Törli a hirdetést: ${row.make} ${row.model}?`)) return;
    const supabase = getBrowserSupabase();
    if (!supabase) return;
    const { data: images } = await supabase.from("vehicle_images").select("storage_path").eq("vehicle_id", row.id);
    const paths = (images ?? [])
      .map((image) => image.storage_path as string | null)
      .filter((path): path is string => Boolean(path) && !path?.startsWith("/"));
    const { error: deleteError } = await supabase.from("vehicles").delete().eq("id", row.id);
    if (deleteError) {
      setError("A törlés nem sikerült.");
      return;
    }
    if (paths.length) await supabase.storage.from("vehicle-images").remove(paths);
    await load();
  }

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <h1 className="font-serif text-5xl">Járművek</h1>
        <Link href="/admin/jarmuvek/uj" className="inline-flex min-h-11 items-center justify-center bg-paper px-5 text-sm text-obsidian">Új jármű</Link>
      </div>
      {error ? <p className="mt-4 text-rose">{error}</p> : null}
      {rows.length === 0 ? <p className="mt-8 text-muted">Még nincs jármű.</p> : null}
      <ul className="mt-8 border-t border-line">
        {rows.map((row) => (
          <li key={row.id} className="border-b border-line py-5">
            <h2 className="font-serif text-3xl">{row.make} {row.model}</h2>
            <p className="mt-2 text-sm text-muted">
              {row.year} · {formatHuf(row.price_huf)} · {row.published ? "Közzétéve" : "Piszkozat"}
              {row.sold ? " · Eladva" : ""}
              {row.hide_when_sold ? " · Eladva és rejtett" : ""}
              {row.is_demo ? " · Demó" : ""}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <Link href={`/admin/jarmuvek/szerkesztes?id=${row.id}`} className="inline-flex min-h-11 items-center px-3 text-sm underline">Szerkesztés</Link>
              <button type="button" className="inline-flex min-h-11 items-center px-3 text-sm" onClick={() => void patch(row.id, { published: !row.published })}>
                {row.published ? "Visszavonás" : "Közzététel"}
              </button>
              <button type="button" className="inline-flex min-h-11 items-center px-3 text-sm" onClick={() => void patch(row.id, { sold: !row.sold })}>
                {row.sold ? "Újra elérhető" : "Eladva"}
              </button>
              <button type="button" className="inline-flex min-h-11 items-center px-3 text-sm" onClick={() => void remove(row)}>Törlés</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
