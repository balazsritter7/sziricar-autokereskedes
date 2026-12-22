"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const KEY = "sziricar-cookie-consent";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        if (!window.localStorage.getItem(KEY)) setVisible(true);
      } catch {
        setVisible(true);
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  function choose(value: "all" | "necessary") {
    try {
      window.localStorage.setItem(KEY, value);
    } catch {
      /* a választás csak ebben a munkamenetben marad el */
    }
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-graphite px-5 py-4 md:px-10">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <p className="max-w-3xl text-sm leading-6 text-paper">
          A weboldal a választás megjegyzéséhez egy szükséges tárolót használ a böngészőben. Analitikai vagy marketing süti
          nincs beállítva.{" "}
          <Link href="/sutik" className="inline-flex min-h-11 items-center underline decoration-metal underline-offset-4">
            Süti tájékoztató
          </Link>
        </p>
        <div className="flex flex-col gap-2 sm:flex-row">
          <button type="button" className="lift inline-flex min-h-11 items-center justify-center bg-paper px-5 text-sm text-obsidian" onClick={() => choose("all")}>
            Elfogadom
          </button>
          <button type="button" className="lift inline-flex min-h-11 items-center justify-center border border-paper/40 px-5 text-sm" onClick={() => choose("necessary")}>
            Csak a szükséges
          </button>
        </div>
      </div>
    </div>
  );
}
