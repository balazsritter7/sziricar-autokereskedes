import { services } from "@/data/journey";
import { Reveal } from "@/components/reveal";

export function Services() {
  return (
    <section id="szolgaltatasok" className="border-t border-line">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-5 py-20 md:px-10 md:py-28 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <p className="text-xs uppercase tracking-[0.22em] text-metal">Szolgáltatások</p>
          <h2 className="mt-4 font-serif text-4xl leading-tight md:text-5xl">Amit a kereskedésben intézhet.</h2>
        </Reveal>
        <ol className="lg:col-span-8">
          {services.map((service, index) => (
            <li key={service.title} className="grid gap-3 border-t border-line py-6 md:grid-cols-12">
              <p className="font-serif text-2xl text-metal md:col-span-2">{String(index + 1).padStart(2, "0")}</p>
              <div className="md:col-span-10">
                <h3 className="font-serif text-2xl">{service.title}</h3>
                <p className="mt-2 max-w-2xl text-muted">{service.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
