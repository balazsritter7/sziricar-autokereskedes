import Image from "next/image";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative -mt-[var(--header-h)] min-h-[100svh] overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/images/hero.jpg"
          alt="Fekete Porsche Panamera alkonyatkor, országúton. Illusztráció, nem a kereskedés készlete."
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>
      <div className="relative z-10 flex min-h-[100svh] flex-col justify-end">
        <div className="w-full bg-obsidian px-5 py-10 md:mb-10 md:ml-8 md:max-w-[40rem] md:px-12 md:py-14 lg:ml-16">
          <p className="text-xs uppercase tracking-[0.22em] text-metal">Pécs · Autókereskedés</p>
          <h1 className="mt-4 font-serif text-[clamp(2.6rem,6.2vw,5.4rem)] font-medium leading-[0.96] tracking-[-0.03em]">
            Találja meg következő autóját.
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-muted">
            Fedezze fel a Sziricar autókínálatát Pécsen, és találja meg az igényeihez legjobban illő gépjárművet.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/autok" className="lift inline-flex min-h-11 items-center justify-center bg-paper px-6 text-sm text-obsidian">
              Autókínálat megtekintése
            </Link>
            <Link href="/kapcsolat" className="lift inline-flex min-h-11 items-center justify-center border border-paper/40 px-6 text-sm">
              Kapcsolatfelvétel
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
