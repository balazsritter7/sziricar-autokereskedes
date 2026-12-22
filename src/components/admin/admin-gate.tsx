"use client";

import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";
import { getBrowserSupabase } from "@/lib/supabase-browser";

type Phase = "loading" | "offline" | "login" | "denied" | "ready";

export function AdminGate({ children }: { children: React.ReactNode }) {
  const [phase, setPhase] = useState<Phase>(() => (getBrowserSupabase() ? "loading" : "offline"));
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  useEffect(() => {
    const supabase = getBrowserSupabase();
    if (!supabase) return;
    let active = true;

    async function readSession() {
      const client = getBrowserSupabase();
      if (!client) return;
      const { data } = await client.auth.getSession();
      if (!active) return;
      const user = data.session?.user;
      if (!user) {
        setPhase("login");
        return;
      }
      const { data: row } = await client.from("admin_users").select("user_id").eq("user_id", user.id).maybeSingle();
      if (!active) return;
      if (!row) {
        await client.auth.signOut();
        setPhase("denied");
        return;
      }
      setPhase("ready");
    }

    void readSession();
    const { data: subscription } = supabase.auth.onAuthStateChange(() => {
      void readSession();
    });
    return () => {
      active = false;
      subscription.subscription.unsubscribe();
    };
  }, []);

  async function signIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const supabase = getBrowserSupabase();
    if (!supabase) return;
    setPending(true);
    setError("");
    const { data, error: signError } = await supabase.auth.signInWithPassword({ email, password });
    if (signError || !data.user) {
      setPending(false);
      setError("Hibás e-mail vagy jelszó.");
      return;
    }
    const { data: row } = await supabase.from("admin_users").select("user_id").eq("user_id", data.user.id).maybeSingle();
    if (!row) {
      await supabase.auth.signOut();
      setPending(false);
      setPhase("denied");
      setError("Ehhez a fiókhoz nincs admin jogosultság.");
      return;
    }
    setPhase("ready");
    setPending(false);
  }

  async function signOut() {
    await getBrowserSupabase()?.auth.signOut();
    setPhase("login");
  }

  const offline = phase === "offline" || phase === "loading";

  return (
    <div className="min-h-full bg-obsidian text-paper">
      <header className="border-b border-line">
        <div className="mx-auto flex min-h-20 max-w-[1100px] flex-wrap items-center justify-between gap-3 px-5 py-3 md:px-8">
          <Link href="/admin" className="inline-flex min-h-11 items-center font-serif text-2xl">Sziricar admin</Link>
          <nav className="flex flex-wrap items-center gap-2" aria-label="Admin menü">
            <Link href="/" className="inline-flex min-h-11 items-center px-2 text-sm">Weboldal</Link>
            {phase === "ready" ? (
              <>
                <Link href="/admin/jarmuvek" className="inline-flex min-h-11 items-center px-2 text-sm">Járművek</Link>
                <Link href="/admin/erdeklodesek" className="inline-flex min-h-11 items-center px-2 text-sm">Érdeklődések</Link>
                <button type="button" className="inline-flex min-h-11 items-center px-2 text-sm" onClick={() => void signOut()}>Kijelentkezés</button>
              </>
            ) : null}
          </nav>
        </div>
      </header>
      <div className="mx-auto max-w-[1100px] px-5 py-10 md:px-8">
        {phase === "ready" ? children : (
          <div className="max-w-xl">
            <h1 className="font-serif text-5xl">Adminisztráció</h1>
            {phase === "loading" ? <p className="mt-4 text-muted">Ellenőrzés…</p> : null}
            {phase === "offline" ? (
              <p className="mt-4 text-lg leading-8 text-muted">
                A belépéshez Supabase kapcsolat szükséges. Állítsa be a NEXT_PUBLIC_SUPABASE_URL és a NEXT_PUBLIC_SUPABASE_ANON_KEY változókat. Amíg ezek hiányoznak, a nyilvános oldal a demó készletet mutatja, és az űrlapok nem küldenek üzenetet.
              </p>
            ) : null}
            {phase === "denied" ? <p className="mt-4 text-rose">Ehhez a fiókhoz nincs admin jogosultság.</p> : null}
            <form onSubmit={signIn} className="mt-8 flex flex-col gap-5">
              <div>
                <label htmlFor="admin-email" className="mb-2 block text-sm">E-mail</label>
                <input id="admin-email" type="email" autoComplete="username" required={!offline} disabled={offline || pending} value={email} onChange={(event) => setEmail(event.target.value)} className="h-12 w-full border-b border-line bg-transparent px-1" />
              </div>
              <div>
                <label htmlFor="admin-password" className="mb-2 block text-sm">Jelszó</label>
                <input id="admin-password" type="password" autoComplete="current-password" required={!offline} disabled={offline || pending} value={password} onChange={(event) => setPassword(event.target.value)} className="h-12 w-full border-b border-line bg-transparent px-1" />
              </div>
              <button type="submit" disabled={offline || pending} className="inline-flex min-h-11 items-center justify-center bg-paper px-5 text-sm text-obsidian disabled:opacity-50">
                {pending ? "Belépés…" : "Belépés"}
              </button>
              {error ? <p role="alert" className="text-sm text-rose">{error}</p> : null}
            </form>
            <ul className="mt-10 space-y-2 text-sm text-muted">
              <li>Járművek felvitele, szerkesztése, közzététele és törlése.</li>
              <li>Fotók feltöltése, sorrendje és törlése.</li>
              <li>Árak módosítása, eladott státusz, elrejtés.</li>
              <li>Érdeklődések listája, státusza és jegyzete.</li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
