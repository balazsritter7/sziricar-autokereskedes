"use client";

export default function SiteError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="mx-auto max-w-3xl px-5 py-20">
      <h1 className="font-serif text-5xl">Valami hiba történt</h1>
      <p className="mt-4 text-lg text-muted">Az oldal most nem tölthető be. Próbálja meg újra.</p>
      <button type="button" onClick={() => reset()} className="lift mt-6 inline-flex min-h-11 items-center bg-paper px-5 text-sm text-obsidian">
        Újrapróbálás
      </button>
    </div>
  );
}
