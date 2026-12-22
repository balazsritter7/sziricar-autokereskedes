import { mapEmbedSrc, mapExternalHref, site } from "@/config/site";

export function MapEmbed({ className = "" }: { className?: string }) {
  return (
    <div className={className}>
      <iframe
        title={`Térkép: ${site.addressLine}`}
        src={mapEmbedSrc()}
        className="h-[360px] w-full border-0 md:h-[420px]"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
      <a href={mapExternalHref()} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex min-h-11 items-center underline">
        Megnyitás a Google Térképen
      </a>
    </div>
  );
}
