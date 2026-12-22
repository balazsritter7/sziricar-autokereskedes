"use client";

import { useEffect, useState } from "react";
import { formatWhen } from "@/lib/format";
import { inquiryStatusLabel, INQUIRY_STATUSES, type InquiryStatus } from "@/lib/types";
import { getBrowserSupabase } from "@/lib/supabase-browser";

type Row = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  message: string;
  status: InquiryStatus;
  notes: string | null;
  created_at: string;
  vehicles: { make: string; model: string } | { make: string; model: string }[] | null;
};

export function InquiryManager() {
  const [rows, setRows] = useState<Row[]>([]);
  const [filter, setFilter] = useState<InquiryStatus | "">("");
  const [error, setError] = useState("");

  async function load() {
    const supabase = getBrowserSupabase();
    if (!supabase) return;
    let query = supabase.from("inquiries").select("*, vehicles(make, model)").order("created_at", { ascending: false });
    if (filter) query = query.eq("status", filter);
    const { data, error: loadError } = await query;
    if (loadError) {
      setError("Az érdeklődések nem tölthetők be.");
      return;
    }
    setRows((data ?? []) as Row[]);
  }

  useEffect(() => {
    const supabase = getBrowserSupabase();
    if (!supabase) return;
    let active = true;
    void (async () => {
      let query = supabase.from("inquiries").select("*, vehicles(make, model)").order("created_at", { ascending: false });
      if (filter) query = query.eq("status", filter);
      const { data, error: loadError } = await query;
      if (!active) return;
      if (loadError) {
        setError("Az érdeklődések nem tölthetők be.");
        return;
      }
      setRows((data ?? []) as Row[]);
    })();
    return () => {
      active = false;
    };
  }, [filter]);

  async function save(row: Row, status: InquiryStatus, notes: string) {
    const supabase = getBrowserSupabase();
    if (!supabase) return;
    const { error: updateError } = await supabase.from("inquiries").update({ status, notes }).eq("id", row.id);
    if (updateError) {
      setError("A mentés nem sikerült.");
      return;
    }
    setError("");
    await load();
  }

  return (
    <div>
      <h1 className="font-serif text-5xl">Érdeklődések</h1>
      <div className="mt-6 max-w-xs">
        <label htmlFor="status-filter" className="mb-2 block text-sm">Státusz</label>
        <select id="status-filter" value={filter} onChange={(event) => setFilter(event.target.value as InquiryStatus | "")} className="h-12 w-full border-b border-line bg-transparent">
          <option value="">Összes</option>
          {INQUIRY_STATUSES.map((status) => (
            <option key={status} value={status}>{inquiryStatusLabel[status]}</option>
          ))}
        </select>
      </div>
      {error ? <p className="mt-4 text-rose">{error}</p> : null}
      {rows.length === 0 ? <p className="mt-8 text-muted">Nincs megjeleníthető érdeklődés.</p> : null}
      <ul className="mt-8 space-y-6">
        {rows.map((row) => <InquiryCard key={row.id} row={row} onSave={save} />)}
      </ul>
    </div>
  );
}

function vehicleLabel(row: Row) {
  const vehicle = Array.isArray(row.vehicles) ? row.vehicles[0] : row.vehicles;
  return vehicle ? `${vehicle.make} ${vehicle.model}` : "Általános megkeresés";
}

function InquiryCard({ row, onSave }: { row: Row; onSave: (row: Row, status: InquiryStatus, notes: string) => Promise<void> }) {
  const [status, setStatus] = useState<InquiryStatus>(row.status);
  const [notes, setNotes] = useState(row.notes ?? "");
  return (
    <li className="border border-line p-5">
      <p className="text-sm text-metal">{formatWhen(row.created_at)}</p>
      <h2 className="mt-2 font-serif text-3xl">{row.name}</h2>
      <p className="mt-2 text-sm text-muted">{row.email}{row.phone ? ` · ${row.phone}` : ""} · {vehicleLabel(row)}</p>
      <p className="mt-4 leading-7">{row.message}</p>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <div>
          <label htmlFor={`status-${row.id}`} className="mb-2 block text-sm">Státusz</label>
          <select id={`status-${row.id}`} value={status} onChange={(event) => setStatus(event.target.value as InquiryStatus)} className="h-12 w-full border-b border-line bg-transparent">
            {INQUIRY_STATUSES.map((item) => <option key={item} value={item}>{inquiryStatusLabel[item]}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor={`notes-${row.id}`} className="mb-2 block text-sm">Jegyzet</label>
          <textarea id={`notes-${row.id}`} value={notes} onChange={(event) => setNotes(event.target.value)} rows={3} className="min-h-24 w-full border-b border-line bg-transparent py-2" />
        </div>
      </div>
      <button type="button" className="mt-4 inline-flex min-h-11 items-center bg-paper px-5 text-sm text-obsidian" onClick={() => void onSave(row, status, notes)}>Mentés</button>
    </li>
  );
}
