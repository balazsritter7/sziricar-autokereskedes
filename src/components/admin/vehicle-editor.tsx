"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useEffect, useState } from "react";
import { BODY_TYPES, DRIVETRAINS, FUELS, GEARBOXES } from "@/lib/types";
import { slugify } from "@/lib/format";
import { getBrowserSupabase } from "@/lib/supabase-browser";

type ImageRow = { id: string; public_url: string; storage_path: string; alt: string; sort_order: number };

type FormState = {
  make: string; model: string; slug: string; year: string; mileageKm: string; fuel: string; gearbox: string;
  priceHuf: string; color: string; bodyType: string; powerKw: string; drivetrain: string; doors: string;
  description: string; published: boolean; sold: boolean; hideWhenSold: boolean; isDemo: boolean;
};

const emptyForm: FormState = {
  make: "", model: "", slug: "", year: "", mileageKm: "", fuel: "Benzin", gearbox: "Manuális", priceHuf: "",
  color: "", bodyType: "Limuzin", powerKw: "", drivetrain: "Első", doors: "5", description: "",
  published: false, sold: false, hideWhenSold: false, isDemo: false,
};

const fieldClass = "h-12 w-full border-b border-line bg-transparent px-1";

export function VehicleEditor({ vehicleId }: { vehicleId?: string }) {
  const router = useRouter();
  const [form, setForm] = useState<FormState>(emptyForm);
  const [images, setImages] = useState<ImageRow[]>([]);
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");
  const [pending, setPending] = useState(false);

  useEffect(() => {
    if (!vehicleId) return;
    const supabase = getBrowserSupabase();
    if (!supabase) return;
    let active = true;
    void (async () => {
      const { data, error: loadError } = await supabase.from("vehicles").select("*, vehicle_images(*)").eq("id", vehicleId).maybeSingle();
      if (!active) return;
      if (loadError || !data) {
        setError("A jármű nem tölthető be.");
        return;
      }
      const row = data as Record<string, unknown> & { vehicle_images?: ImageRow[] };
      setForm({
        make: String(row.make ?? ""),
        model: String(row.model ?? ""),
        slug: String(row.slug ?? ""),
        year: String(row.year ?? ""),
        mileageKm: String(row.mileage_km ?? ""),
        fuel: String(row.fuel ?? "Benzin"),
        gearbox: String(row.gearbox ?? "Manuális"),
        priceHuf: String(row.price_huf ?? ""),
        color: String(row.color ?? ""),
        bodyType: String(row.body_type ?? ""),
        powerKw: row.power_kw == null ? "" : String(row.power_kw),
        drivetrain: String(row.drivetrain ?? ""),
        doors: row.doors == null ? "" : String(row.doors),
        description: String(row.description ?? ""),
        published: Boolean(row.published),
        sold: Boolean(row.sold),
        hideWhenSold: Boolean(row.hide_when_sold),
        isDemo: Boolean(row.is_demo),
      });
      setImages([...(row.vehicle_images ?? [])].sort((a, b) => a.sort_order - b.sort_order));
    })();
    return () => {
      active = false;
    };
  }, [vehicleId]);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function payload() {
    return {
      make: form.make.trim(),
      model: form.model.trim(),
      slug: form.slug.trim(),
      year: Number(form.year),
      mileage_km: Number(form.mileageKm),
      fuel: form.fuel,
      gearbox: form.gearbox,
      price_huf: Number(form.priceHuf),
      color: form.color.trim() || null,
      body_type: form.bodyType.trim() || null,
      power_kw: form.powerKw.trim() ? Number(form.powerKw) : null,
      drivetrain: form.drivetrain.trim() || null,
      doors: form.doors.trim() ? Number(form.doors) : null,
      description: form.description.trim(),
      published: form.published,
      sold: form.sold,
      hide_when_sold: form.hideWhenSold,
      is_demo: form.isDemo,
    };
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = payload();
    if (!data.make || !data.model || !data.slug) return setError("A márka, a modell és a slug kötelező.");
    if (!Number.isInteger(data.year) || data.year < 1950 || data.year > 2100) return setError("Az évjárat 1950 és 2100 között legyen.");
    if (!Number.isInteger(data.mileage_km) || data.mileage_km < 0) return setError("A futásteljesítmény nem lehet negatív.");
    if (!Number.isInteger(data.price_huf) || data.price_huf < 0) return setError("Az ár nem lehet negatív.");
    if (!data.description) return setError("A leírás kötelező.");
    const supabase = getBrowserSupabase();
    if (!supabase) return;
    setPending(true);
    setError("");
    if (vehicleId) {
      const { error: updateError } = await supabase.from("vehicles").update(data).eq("id", vehicleId);
      setPending(false);
      if (updateError) return setError("A mentés nem sikerült. Ellenőrizze, hogy a slug egyedi-e.");
      setStatus("A módosítások elmentve.");
      return;
    }
    const { data: created, error: insertError } = await supabase.from("vehicles").insert(data).select("id").single();
    setPending(false);
    if (insertError || !created) return setError("A mentés nem sikerült. Ellenőrizze, hogy a slug egyedi-e.");
    router.push(`/admin/jarmuvek/szerkesztes?id=${created.id}`);
  }

  async function upload(files: FileList | null) {
    if (!files || !vehicleId) return;
    const supabase = getBrowserSupabase();
    if (!supabase) return;
    setError("");
    for (const file of [...files]) {
      if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
        setError("Csak JPG, PNG vagy WEBP tölthető fel.");
        continue;
      }
      if (file.size > 8 * 1024 * 1024) {
        setError("A fájl legfeljebb 8 MB lehet.");
        continue;
      }
      const extension = file.type === "image/png" ? "png" : file.type === "image/webp" ? "webp" : "jpg";
      const path = `${vehicleId}/${crypto.randomUUID()}.${extension}`;
      const uploaded = await supabase.storage.from("vehicle-images").upload(path, file, { contentType: file.type });
      if (uploaded.error) {
        setError("A fotó feltöltése nem sikerült.");
        continue;
      }
      const { data: publicUrl } = supabase.storage.from("vehicle-images").getPublicUrl(path);
      const { error: insertError } = await supabase.from("vehicle_images").insert({
        vehicle_id: vehicleId,
        storage_path: path,
        public_url: publicUrl.publicUrl,
        alt: `${form.make} ${form.model}`.trim(),
        sort_order: images.length,
      });
      if (insertError) setError("A fotó adatait nem sikerült menteni.");
    }
    const { data } = await supabase.from("vehicle_images").select("*").eq("vehicle_id", vehicleId).order("sort_order");
    setImages((data ?? []) as ImageRow[]);
  }

  async function move(index: number, direction: -1 | 1) {
    const next = index + direction;
    if (!vehicleId || next < 0 || next >= images.length) return;
    const supabase = getBrowserSupabase();
    if (!supabase) return;
    const copy = [...images];
    const [item] = copy.splice(index, 1);
    copy.splice(next, 0, item);
    await Promise.all(copy.map((image, imageIndex) => supabase.from("vehicle_images").update({ sort_order: imageIndex }).eq("id", image.id)));
    setImages(copy.map((image, imageIndex) => ({ ...image, sort_order: imageIndex })));
  }

  async function removeImage(image: ImageRow) {
    if (!window.confirm("Törli a fotót?")) return;
    const supabase = getBrowserSupabase();
    if (!supabase) return;
    await supabase.from("vehicle_images").delete().eq("id", image.id);
    if (image.storage_path && !image.storage_path.startsWith("/")) {
      await supabase.storage.from("vehicle-images").remove([image.storage_path]);
    }
    setImages((current) => current.filter((item) => item.id !== image.id));
  }

  async function saveAlt(image: ImageRow, alt: string) {
    const supabase = getBrowserSupabase();
    if (!supabase) return;
    await supabase.from("vehicle_images").update({ alt }).eq("id", image.id);
    setImages((current) => current.map((item) => (item.id === image.id ? { ...item, alt } : item)));
  }

  async function removeVehicle() {
    if (!vehicleId || !window.confirm("Törli a hirdetést?")) return;
    const supabase = getBrowserSupabase();
    if (!supabase) return;
    const paths = images.map((image) => image.storage_path).filter((path) => path && !path.startsWith("/"));
    const { error: deleteError } = await supabase.from("vehicles").delete().eq("id", vehicleId);
    if (deleteError) return setError("A törlés nem sikerült.");
    if (paths.length) await supabase.storage.from("vehicle-images").remove(paths);
    router.push("/admin/jarmuvek");
  }

  return (
    <div>
      <h1 className="font-serif text-5xl">{vehicleId ? "Jármű szerkesztése" : "Új jármű"}</h1>
      <form onSubmit={onSubmit} className="mt-8 grid gap-5 md:grid-cols-2">
        <Field label="Márka" id="make" value={form.make} onChange={(value) => update("make", value)} />
        <Field label="Modell" id="model" value={form.model} onChange={(value) => update("model", value)} />
        <div className="md:col-span-2">
          <label htmlFor="slug" className="mb-2 block text-sm">Slug</label>
          <div className="flex flex-col gap-2 sm:flex-row">
            <input id="slug" value={form.slug} onChange={(event) => update("slug", event.target.value)} className={fieldClass} />
            <button type="button" className="inline-flex min-h-11 items-center px-3 text-sm underline" onClick={() => update("slug", slugify(`${form.make} ${form.model} ${form.year}`))}>
              Címke készítése
            </button>
          </div>
        </div>
        <Field label="Évjárat" id="year" value={form.year} onChange={(value) => update("year", value)} />
        <Field label="Futásteljesítmény (km)" id="mileage" value={form.mileageKm} onChange={(value) => update("mileageKm", value)} />
        <SelectField label="Üzemanyag" id="fuel" value={form.fuel} options={FUELS} onChange={(value) => update("fuel", value)} />
        <SelectField label="Sebességváltó" id="gearbox" value={form.gearbox} options={GEARBOXES} onChange={(value) => update("gearbox", value)} />
        <Field label="Ár (Ft)" id="price" value={form.priceHuf} onChange={(value) => update("priceHuf", value)} />
        <Field label="Szín" id="color" value={form.color} onChange={(value) => update("color", value)} />
        <SelectField label="Kivitel" id="body" value={form.bodyType} options={BODY_TYPES} onChange={(value) => update("bodyType", value)} />
        <SelectField label="Hajtás" id="drive" value={form.drivetrain} options={DRIVETRAINS} onChange={(value) => update("drivetrain", value)} />
        <Field label="Teljesítmény (kW)" id="power" value={form.powerKw} onChange={(value) => update("powerKw", value)} />
        <Field label="Ajtók" id="doors" value={form.doors} onChange={(value) => update("doors", value)} />
        <div className="md:col-span-2">
          <label htmlFor="description" className="mb-2 block text-sm">Leírás</label>
          <textarea id="description" value={form.description} onChange={(event) => update("description", event.target.value)} rows={6} className="min-h-32 w-full border-b border-line bg-transparent px-1 py-3" />
        </div>
        <Check label="Közzétéve" checked={form.published} onChange={(value) => update("published", value)} />
        <Check label="Eladva" checked={form.sold} onChange={(value) => update("sold", value)} />
        <Check label="Eladott jármű elrejtése a kínálatból" checked={form.hideWhenSold} onChange={(value) => update("hideWhenSold", value)} />
        <Check label="Demó hirdetés" checked={form.isDemo} onChange={(value) => update("isDemo", value)} />
        <div className="flex flex-wrap gap-3 md:col-span-2">
          <button type="submit" disabled={pending} className="inline-flex min-h-11 items-center bg-paper px-5 text-sm text-obsidian disabled:opacity-60">{pending ? "Mentés…" : "Mentés"}</button>
          {vehicleId ? <button type="button" className="inline-flex min-h-11 items-center px-3 text-sm" onClick={() => void removeVehicle()}>Hirdetés törlése</button> : null}
        </div>
      </form>
      {error ? <p className="mt-4 text-rose">{error}</p> : null}
      {status ? <p className="mt-4 text-paper">{status}</p> : null}
      <section className="mt-12 border-t border-line pt-8">
        <h2 className="font-serif text-3xl">Fotók</h2>
        {vehicleId ? (
          <>
            <div className="mt-4">
              <label htmlFor="photos" className="mb-2 block text-sm">Fotó feltöltése</label>
              <input id="photos" type="file" accept="image/jpeg,image/png,image/webp" multiple className="block min-h-11 w-full text-sm" onChange={(event) => void upload(event.target.files)} />
            </div>
            <ul className="mt-6 space-y-4">
              {images.map((image, index) => (
                <li key={image.id} className="grid gap-3 border border-line p-3 md:grid-cols-[160px_1fr]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={image.public_url} alt={image.alt || "Járműfotó"} className="aspect-[3/2] w-full object-cover" />
                  <div>
                    <label htmlFor={`alt-${image.id}`} className="mb-2 block text-sm">Alternatív szöveg</label>
                    <input id={`alt-${image.id}`} defaultValue={image.alt} className={fieldClass} onBlur={(event) => void saveAlt(image, event.target.value)} />
                    <div className="mt-3 flex flex-wrap gap-2">
                      <button type="button" className="inline-flex min-h-11 items-center px-3 text-sm" onClick={() => void move(index, -1)}>Feljebb</button>
                      <button type="button" className="inline-flex min-h-11 items-center px-3 text-sm" onClick={() => void move(index, 1)}>Lejjebb</button>
                      <button type="button" className="inline-flex min-h-11 items-center px-3 text-sm" onClick={() => void removeImage(image)}>Fotó törlése</button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            {images.length === 0 ? <p className="mt-4 text-muted">Még nincs fotó.</p> : null}
          </>
        ) : (
          <p className="mt-4 text-muted">A mentés után tölthet fel fotókat.</p>
        )}
      </section>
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

function SelectField({ id, label, value, options, onChange }: { id: string; label: string; value: string; options: readonly string[]; onChange: (value: string) => void }) {
  const values = options.includes(value) || value === "" ? options : [value, ...options];
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm">{label}</label>
      <select id={id} value={value} onChange={(event) => onChange(event.target.value)} className={fieldClass}>
        {values.map((option) => <option key={option} value={option}>{option}</option>)}
      </select>
    </div>
  );
}

function Check({ label, checked, onChange }: { label: string; checked: boolean; onChange: (value: boolean) => void }) {
  return (
    <label className="flex min-h-11 items-center gap-3">
      <input type="checkbox" className="size-11" checked={checked} onChange={(event) => onChange(event.target.checked)} />
      <span>{label}</span>
    </label>
  );
}
