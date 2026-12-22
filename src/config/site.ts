function resolveSiteUrl() {
  const raw = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  try {
    return new URL(raw).toString().replace(/\/$/, "");
  } catch {
    return "http://localhost:3000";
  }
}

/**
 * Ellenőrzött cégadatok és szerkeszthető elérhetőségek.
 * Telefonszám, e-mail és nyitvatartás csak itt módosítandó.
 * A phoneTel mezőt töltsék ki, és a phoneDisplay értékéből vegyék ki az X karaktereket,
 * hogy a hívás link élő legyen. Addig a link nem tárcsáz.
 */
export const site = {
  name: "Sziricar Autókereskedelmi Kft.",
  shortName: "Sziricar",
  street: "Csillag utca 28.",
  postalCode: "7626",
  city: "Pécs",
  countryCode: "HU",
  addressLine: "7626 Pécs, Csillag utca 28.",
  establishedLabel: "2021. március",
  foundingDate: "2021-03",
  companyNumber: "02-09-085745",
  taxNumber: "29164396-2-01",
  phoneDisplay: "+36 XX XXX XXXX",
  phoneTel: "",
  email: "info@[domain]",
  hours: "Nyitvatartás hamarosan",
  url: resolveSiteUrl(),
  mapQuery: "7626 Pécs, Csillag utca 28.",
  demoNotice: "Demó hirdetés – a valós készlet feltöltés alatt",
  demoFormNotice: "Demó – az üzenet nem lett elküldve",
} as const;

export const navItems = [
  { href: "/", label: "Főoldal" },
  { href: "/autok", label: "Autókínálat" },
  { href: "/rolunk", label: "Rólunk" },
  { href: "/kapcsolat", label: "Kapcsolat" },
] as const;

export function isDialablePhone() {
  const tel = site.phoneTel.replace(/[^\d+]/g, "");
  return tel.length >= 8 && !site.phoneDisplay.includes("X");
}

export function phoneHref() {
  return isDialablePhone() ? `tel:${site.phoneTel.replace(/[^\d+]/g, "")}` : "/kapcsolat";
}

export function isDeliverableEmail() {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(site.email) && !site.email.includes("[") && !site.email.includes("]");
}

export function emailHref() {
  return isDeliverableEmail() ? `mailto:${site.email}` : "/kapcsolat#urlap";
}

export function mapEmbedSrc() {
  return `https://maps.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&hl=hu&z=16&output=embed`;
}

export function mapExternalHref() {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapQuery)}`;
}

export function isDemoMode() {
  if (process.env.NEXT_PUBLIC_DEMO_STATIC === "1") return true;
  return !process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
}
