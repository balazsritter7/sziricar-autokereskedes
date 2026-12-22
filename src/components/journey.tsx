import { journeySteps } from "@/data/journey";
import { Reveal } from "@/components/reveal";

export function Journey() {
  return (
    <section id="vasarlas-menete" className="border-t border-line">
      <div className="mx-auto max-w-[1440px] px-5 py-20 md:px-10 md:py-28">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.22em] text-metal">A vásárlás menete</p>
          <h2 className="mt-4 max-w-3xl font-serif text-4xl leading-tight md:text-6xl">Négy lépés a kiválasztástól az egyeztetésig.</h2>
        </Reveal>
        <ol className="mt-14">
          {journeySteps.map((step, index) => (
            <li key={step.n} className={`border-t border-line py-8 ${index % 2 === 1 ? "md:pl-[18%] lg:pl-[30%]" : "md:pr-[12%]"}`}>
              <Reveal>
                <p className="font-serif text-5xl text-metal md:text-7xl">{step.n}</p>
                <h3 className="mt-3 font-serif text-3xl md:text-4xl">{step.title}</h3>
                <p className="mt-3 max-w-xl text-lg leading-8 text-muted">{step.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
