import { CookieBanner } from "@/components/cookie-banner";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a className="skip-link" href="#tartalom">
        Ugrás a tartalomhoz
      </a>
      <Header />
      <main id="tartalom" tabIndex={-1} className="flex-1 pt-[var(--header-h)] outline-none">
        {children}
      </main>
      <Footer />
      <CookieBanner />
    </>
  );
}
