import type { Metadata, Viewport } from "next";
import { Fraunces, Outfit } from "next/font/google";
import { site } from "@/config/site";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-outfit",
});

const fraunces = Fraunces({
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600"],
  display: "swap",
  variable: "--font-fraunces",
});

const description =
  "A Sziricar Autókereskedelmi Kft. autókereskedése Pécsen, Baranya vármegyében. Autóvásárlás Pécs: böngésszen a kínálatban, és egyeztessen személyes megtekintést a Csillag utca 28. alatt.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Autókereskedés Pécs",
    template: "%s | Sziricar Autókereskedelmi Kft.",
  },
  description,
  applicationName: site.name,
  keywords: [
    "Autókereskedés Pécs",
    "Autóvásárlás Pécs",
    "Gépjármű-kereskedés Pécs",
    "Autókereskedés Baranya",
    "Sziricar",
  ],
  openGraph: {
    type: "website",
    locale: "hu_HU",
    siteName: site.name,
    title: `${site.name} | Autókereskedés Pécs`,
    description,
    images: [
      {
        url: "/images/hero.jpg",
        width: 2400,
        height: 1500,
        alt: "Fekete Porsche Panamera alkonyatkor. Illusztráció, nem a kereskedés készlete.",
      },
    ],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#090909",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="hu" className={`${outfit.variable} ${fraunces.variable} h-full`}>
      <body className="flex min-h-full flex-col font-sans antialiased">{children}</body>
    </html>
  );
}
