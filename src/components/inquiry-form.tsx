"use client";

import { FormEvent, useState } from "react";
import { site } from "@/config/site";
import { getBrowserSupabase, isSupabaseConfigured } from "@/lib/supabase-browser";

type Notice = { kind: "demo" | "ok" | "error"; text: string } | null;

export function InquiryForm({ vehicleId, vehicleLabel }: { vehicleId?: string; vehicleLabel?: string }) {
  const [notice, setNotice] = useState<Notice>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [pending, setPending] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const message = String(data.get("message") || "").trim();
    const nextErrors: Record<string, string> = {};

    if (name.length < 2) nextErrors.name = "Adja meg a nevét.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) nextErrors.email = "Adjon meg érvényes e-mail-címet.";
    if (phone && phone.length < 6) nextErrors.phone = "A telefonszám túl rövid.";
    if (message.length < 10) nextErrors.message = "Az üzenet legalább 10 karakter legyen.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setNotice(null);
      return;
    }

    if (!isSupabaseConfigured()) {
      setNotice({ kind: "demo", text: site.demoFormNotice });
      return;
    }

    const supabase = getBrowserSupabase();
    if (!supabase) {
      setNotice({ kind: "demo", text: site.demoFormNotice });
      return;
    }

    setPending(true);
    const { error } = await supabase.from("inquiries").insert({
      vehicle_id: vehicleId || null,
      name,
      email,
      phone: phone || null,
      message,
      status: "new",
    });
    setPending(false);

    if (error) {
      setNotice({ kind: "error", text: "Az üzenetet nem sikerült elküldeni. Kérjük, próbálja meg később." });
      return;
    }

    form.reset();
    setNotice({ kind: "ok", text: "Köszönjük. Üzenetét rögzítettük, és hamarosan válaszolunk." });
  }

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5" id="urlap">
      {vehicleLabel ? <p className="text-sm text-muted">Érdeklődés: {vehicleLabel}</p> : null}
      <Field id="inquiry-name" name="name" label="Név (kötelező)" autoComplete="name" error={errors.name} />
      <Field id="inquiry-email" name="email" label="E-mail (kötelező)" type="email" autoComplete="email" error={errors.email} />
      <Field id="inquiry-phone" name="phone" label="Telefonszám" type="tel" autoComplete="tel" error={errors.phone} required={false} />
      <div>
        <label htmlFor="inquiry-message" className="mb-2 block text-sm">
          Üzenet (kötelező)
        </label>
        <textarea
          id="inquiry-message"
          name="message"
          required
          rows={5}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? "inquiry-message-error" : undefined}
          className="min-h-32 w-full border-b border-line bg-transparent px-1 py-3 text-paper"
        />
        {errors.message ? (
          <p id="inquiry-message-error" role="alert" className="mt-2 text-sm text-rose">
            {errors.message}
          </p>
        ) : null}
      </div>
      <button type="submit" disabled={pending} className="lift inline-flex min-h-11 items-center justify-center bg-paper px-6 text-sm text-obsidian disabled:opacity-60">
        {pending ? "Küldés…" : "Üzenet elküldése"}
      </button>
      {notice ? (
        <p role="status" data-testid="form-notice" className={`border px-4 py-3 text-sm leading-6 ${notice.kind === "error" ? "border-rose text-rose" : "border-metal text-paper"}`}>
          {notice.text}
        </p>
      ) : null}
      <noscript>
        <p className="text-sm text-muted">Az űrlap elküldéséhez JavaScript szükséges.</p>
      </noscript>
    </form>
  );
}

function Field({
  id,
  name,
  label,
  type = "text",
  autoComplete,
  error,
  required = true,
}: {
  id: string;
  name: string;
  label: string;
  type?: string;
  autoComplete: string;
  error?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm">
        {label}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        autoComplete={autoComplete}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className="h-12 w-full border-b border-line bg-transparent px-1 text-paper"
      />
      {error ? (
        <p id={`${id}-error`} role="alert" className="mt-2 text-sm text-rose">
          {error}
        </p>
      ) : null}
    </div>
  );
}
