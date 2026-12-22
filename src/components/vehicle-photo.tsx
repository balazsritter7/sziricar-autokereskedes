import Image from "next/image";

export function VehiclePhoto({
  src,
  alt,
  priority = false,
  sizes,
  className = "",
}: {
  src?: string;
  alt: string;
  priority?: boolean;
  sizes: string;
  className?: string;
}) {
  return (
    <div className={`relative overflow-hidden bg-graphite ${className}`}>
      {src ? (
        <Image src={src} alt={alt} fill priority={priority} sizes={sizes} className="object-cover" />
      ) : (
        <span className="absolute inset-0 flex items-center justify-center px-4 text-center text-sm text-paper">Fotó hamarosan</span>
      )}
    </div>
  );
}
