import Link from "next/link";
import { SiteShell } from "@/components/site-shell";

export default function NotFound() {
  return (
    <SiteShell>
      <div className="mx-auto max-w-3xl px-5 py-20">
        <h1 className="font-serif text-5xl">Az oldal nem található</h1>
        <p className="mt-4 text-lg text-muted">A kért cím nem szerepel a weboldalon.</p>
        <Link href="/" className="mt-6 inline-flex min-h-11 items-center underline">Vissza a főoldalra</Link>
      </div>
    </SiteShell>
  );
}
