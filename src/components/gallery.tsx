"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { VehicleImage } from "@/lib/types";
import { VehiclePhoto } from "@/components/vehicle-photo";

export function Gallery({ images, title }: { images: VehicleImage[]; title: string }) {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const touchX = useRef<number | null>(null);
  const titleId = useId();
  const current = images[index];
  const many = images.length > 1;

  useEffect(() => {
    if (!open) return;
    const dialog = dialogRef.current;
    const previous = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    dialog?.querySelector<HTMLElement>("button")?.focus();

    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
      if (event.key === "ArrowRight" && images.length > 1) setIndex((value) => (value + 1) % images.length);
      if (event.key === "ArrowLeft" && images.length > 1) setIndex((value) => (value - 1 + images.length) % images.length);
      if (event.key !== "Tab" || !dialog) return;
      const items = [...dialog.querySelectorAll<HTMLElement>("button")];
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
  }, [open, images.length]);

  function shift(direction: number) {
    if (images.length < 2) return;
    setIndex((value) => (value + direction + images.length) % images.length);
  }

  function onTouchStart(event: React.TouchEvent) {
    touchX.current = event.changedTouches[0]?.clientX ?? null;
  }

  function onTouchEnd(event: React.TouchEvent) {
    if (touchX.current == null) return;
    const end = event.changedTouches[0]?.clientX ?? touchX.current;
    const delta = end - touchX.current;
    if (delta > 40) shift(-1);
    if (delta < -40) shift(1);
    touchX.current = null;
  }

  if (!current) {
    return <VehiclePhoto alt={`${title} fotója hamarosan`} sizes="100vw" className="aspect-[3/2] w-full" />;
  }

  const lightbox = open
    ? createPortal(
        <div ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby={titleId} data-testid="lightbox" className="fixed inset-0 z-[70] flex flex-col bg-obsidian">
          <div className="flex items-center justify-between gap-3 px-4 py-3">
            <p id={titleId} className="text-sm text-paper">
              {title}
            </p>
            <button type="button" className="inline-flex min-h-11 min-w-11 items-center justify-center px-3 text-sm" onClick={() => setOpen(false)}>
              Bezárás
            </button>
          </div>
          <div data-testid="lightbox-stage" className="relative mx-auto flex w-full max-w-6xl flex-1 items-center px-4" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
            <VehiclePhoto src={current.src} alt={current.alt} sizes="100vw" className="aspect-[3/2] w-full" />
          </div>
          <div className="flex items-center justify-between gap-3 px-4 py-4">
            {many ? (
              <button type="button" className="inline-flex min-h-11 items-center px-3 text-sm" onClick={() => shift(-1)}>
                Előző kép
              </button>
            ) : (
              <span />
            )}
            <p data-testid="gallery-index">
              {index + 1} / {images.length}
            </p>
            {many ? (
              <button type="button" className="inline-flex min-h-11 items-center px-3 text-sm" onClick={() => shift(1)}>
                Következő kép
              </button>
            ) : (
              <span />
            )}
          </div>
        </div>,
        document.body,
      )
    : null;

  return (
    <div>
      <button
        type="button"
        className="media-zoom relative block aspect-[3/2] w-full overflow-hidden text-left"
        onClick={() => setOpen(true)}
        data-testid="gallery-open"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <Image src={current.src} alt={current.alt} fill priority sizes="(min-width: 1024px) 80vw, 100vw" className="object-cover" />
        <span className="sr-only">Galéria megnyitása</span>
      </button>
      <div className="mt-3 flex items-center justify-between gap-3">
        <p className="text-sm text-muted" data-testid="gallery-count">
          {index + 1} / {images.length}
        </p>
        {many ? (
          <div className="flex gap-2">
            <button type="button" className="inline-flex min-h-11 items-center px-3 text-sm" onClick={() => shift(-1)}>
              Előző kép
            </button>
            <button type="button" className="inline-flex min-h-11 items-center px-3 text-sm" onClick={() => shift(1)}>
              Következő kép
            </button>
          </div>
        ) : null}
      </div>
      {many ? (
        <ul className="mt-3 flex gap-2">
          {images.map((image, imageIndex) => (
            <li key={image.id}>
              <button
                type="button"
                className={`relative block h-16 w-24 overflow-hidden border ${imageIndex === index ? "border-metal" : "border-line"}`}
                onClick={() => setIndex(imageIndex)}
                aria-label={`${imageIndex + 1}. kép mutatása`}
                aria-current={imageIndex === index ? "true" : undefined}
              >
                <Image src={image.src} alt="" fill sizes="96px" className="object-cover" />
              </button>
            </li>
          ))}
        </ul>
      ) : null}
      {lightbox}
    </div>
  );
}
