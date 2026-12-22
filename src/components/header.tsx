"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { navItems, site } from "@/config/site";

function normalize(path: string) {
  if (path.length > 1 && path.endsWith("/")) return path.slice(0, -1);
  return path;
}

function isActive(pathname: string, href: string) {
  const current = normalize(pathname);
  if (href === "/") return current === "/";
  return current === href || current.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    const previous = document.activeElement as HTMLElement | null;
    panel?.querySelectorAll<HTMLElement>("a, button")[0]?.focus();
    document.body.style.overflow = "hidden";

    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }
      if (event.key !== "Tab" || !panel) return;
      const items = [...panel.querySelectorAll<HTMLElement>("a, button")];
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
      previous?.focus();
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-obsidian">
      <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between gap-4 px-5 md:px-10">
        <Link href="/" className="inline-flex min-h-11 flex-col justify-center" onClick={() => setOpen(false)}>
          <span className="font-serif text-2xl leading-none tracking-tight">{site.shortName}</span>
          <span className="mt-1 text-[0.68rem] uppercase tracking-[0.18em] text-metal">Pécs</span>
        </Link>
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Főmenü">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(pathname, item.href) ? "page" : undefined}
              className="nav-link inline-flex min-h-11 items-center px-3 text-sm text-paper"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Link href="/autok" className="lift hidden min-h-11 items-center bg-paper px-5 text-sm text-obsidian lg:inline-flex">
          Autók megtekintése
        </Link>
        <button
          type="button"
          className="inline-flex min-h-11 min-w-11 items-center justify-center px-3 text-sm lg:hidden"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Bezárás" : "Menü"}
        </button>
      </div>
      <div className="border-t border-line px-5 py-2 lg:hidden">
        <Link
          href="/autok"
          onClick={() => setOpen(false)}
          className="lift inline-flex min-h-11 w-full items-center justify-center bg-paper px-4 text-sm text-obsidian"
        >
          Autók megtekintése
        </Link>
      </div>
      {open ? (
        <div
          id={panelId}
          ref={panelRef}
          data-testid="mobile-menu"
          className="fixed inset-x-0 bottom-0 z-40 overflow-y-auto bg-obsidian px-5 py-6 lg:hidden"
          style={{ top: "var(--header-h)" }}
        >
          <nav aria-label="Mobilmenü" className="mx-auto flex max-w-lg flex-col">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(pathname, item.href) ? "page" : undefined}
                onClick={() => setOpen(false)}
                className="nav-link inline-flex min-h-11 items-center border-b border-line font-serif text-2xl"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
