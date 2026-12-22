import Link from "next/link";
import { navItems, site } from "@/config/site";
import { EmailLink, PhoneLink } from "@/components/contact-links";

const legal = [
  { href: "/adatkezeles", label: "Adatkezelési tájékoztató" },
  { href: "/impresszum", label: "Impresszum" },
  { href: "/sutik", label: "Süti tájékoztató" },
];

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-5 py-16 md:px-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="font-serif text-4xl leading-none">{site.shortName}</p>
          <p className="mt-4 max-w-sm text-sm leading-6 text-muted">Autókereskedés Pécsen.</p>
          <address className="mt-6 text-base leading-7">
            {site.name}
            <br />
            {site.addressLine}
          </address>
        </div>
        <div className="lg:col-span-3">
          <p className="text-xs uppercase tracking-[0.18em] text-metal">Menü</p>
          <ul className="mt-4">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="nav-link inline-flex min-h-11 items-center">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-4">
          <p className="text-xs uppercase tracking-[0.18em] text-metal">Elérhetőség</p>
          <div className="mt-4 flex flex-col">
            <PhoneLink />
            <EmailLink />
            <p className="inline-flex min-h-11 items-center text-paper">{site.hours}</p>
          </div>
          <ul className="mt-6">
            {legal.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="nav-link inline-flex min-h-11 items-center text-sm text-muted">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-2 px-5 py-6 text-sm text-muted md:flex-row md:items-center md:justify-between md:px-10">
          <p>
            © {new Date().getFullYear()} {site.name}
          </p>
          <p>
            Cégjegyzékszám: {site.companyNumber}
            <span className="px-2" aria-hidden="true">
              ·
            </span>
            Adószám: {site.taxNumber}
          </p>
        </div>
      </div>
    </footer>
  );
}
