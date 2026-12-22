import type { Metadata } from "next";
import { site } from "@/config/site";
import { EmailLink, PhoneLink } from "@/components/contact-links";
import { InquiryForm } from "@/components/inquiry-form";
import { MapEmbed } from "@/components/map-embed";

export const metadata: Metadata = {
  title: "Kapcsolat",
  description: `Kapcsolat a Sziricar Autókereskedelmi Kft.-vel. Cím: ${site.addressLine}. Autókereskedés Pécsen.`,
  alternates: { canonical: "/kapcsolat" },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-[1440px] px-5 py-12 md:px-10 md:py-16">
      <div className="grid gap-8 lg:grid-cols-12">
        <h1 className="font-serif text-5xl leading-none md:text-7xl lg:col-span-7">Kapcsolat</h1>
        <p className="text-lg leading-8 text-muted lg:col-span-5">
          Írjon az űrlapon, vagy keresse a kereskedést a pécsi címen. A telefonszám, az e-mail és a nyitvatartás a végleges
          adatok megadásáig a lent látható helyőrző.
        </p>
      </div>
      <div className="mt-12 grid gap-12 lg:grid-cols-12">
        <div id="elerhetoseg" className="lg:col-span-5">
          <h2 className="font-serif text-3xl">Telephely</h2>
          <address className="mt-4 text-lg leading-8">
            {site.name}
            <br />
            {site.street}
            <br />
            {site.postalCode} {site.city}
          </address>
          <div className="mt-6 flex flex-col">
            <span className="text-xs uppercase tracking-[0.16em] text-metal">Telefon</span>
            <PhoneLink />
            <span className="mt-4 text-xs uppercase tracking-[0.16em] text-metal">E-mail</span>
            <EmailLink />
            <span className="mt-4 text-xs uppercase tracking-[0.16em] text-metal">Nyitvatartás</span>
            <p className="inline-flex min-h-11 items-center">{site.hours}</p>
          </div>
          <MapEmbed className="mt-8" />
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <h2 className="font-serif text-3xl">Üzenet</h2>
          <div className="mt-6">
            <InquiryForm />
          </div>
        </div>
      </div>
    </div>
  );
}
