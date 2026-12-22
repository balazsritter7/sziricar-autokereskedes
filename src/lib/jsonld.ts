import { site } from "@/config/site";
import type { Vehicle } from "@/lib/types";

export function absoluteUrl(path: string) {
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  return new URL(path, `${site.url}/`).toString();
}

export function dealerJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "AutoDealer",
    "@id": `${site.url}/#dealer`,
    name: site.name,
    legalName: site.name,
    url: site.url,
    foundingDate: site.foundingDate,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.street,
      postalCode: site.postalCode,
      addressLocality: site.city,
      addressCountry: site.countryCode,
    },
    areaServed: { "@type": "City", name: site.city },
    image: absoluteUrl("/images/hero.jpg"),
  };
}

export function vehicleJsonLd(vehicle: Vehicle) {
  return {
    "@context": "https://schema.org",
    "@type": "Car",
    name: `${vehicle.make} ${vehicle.model}`,
    brand: { "@type": "Brand", name: vehicle.make },
    model: vehicle.model,
    vehicleModelDate: String(vehicle.year),
    color: vehicle.color || undefined,
    bodyType: vehicle.bodyType || undefined,
    vehicleTransmission: vehicle.gearbox,
    fuelType: vehicle.fuel,
    numberOfDoors: vehicle.doors || undefined,
    vehicleConfiguration: vehicle.isDemo ? "Demó hirdetés" : vehicle.bodyType || undefined,
    description: vehicle.description,
    image: vehicle.images.map((image) => absoluteUrl(image.src)),
    mileageFromOdometer: {
      "@type": "QuantitativeValue",
      value: vehicle.mileageKm,
      unitCode: "KMT",
    },
    offers: {
      "@type": "Offer",
      price: String(vehicle.priceHuf),
      priceCurrency: "HUF",
      url: absoluteUrl(`/autok/${vehicle.slug}`),
      seller: { "@id": `${site.url}/#dealer` },
    },
  };
}
