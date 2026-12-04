import Link from "next/link";
import ImageSlot from "./ImageSlot";
import Reveal from "./Reveal";
import Floral from "./Floral";
import { brands, findService } from "../lib/salon";

const steps = [
  { title: "Warm soak", text: "Feet rest in a warm, fresh basin to soften and relax." },
  { title: "Scrub", text: "Gentle exfoliation smooths heels and rough spots." },
  { title: "Shape & care", text: "Nails trimmed and shaped, cuticles neatly tidied." },
  { title: "Massage & polish", text: "A soothing massage, then your color of choice." },
];

// Prices come straight from the menu in lib/salon.ts, so they never drift out of sync.
const featured = ["Regular Pedicure", "Regular Pedicure w/ Gel", "Regular Mani & Pedi"];
const spaTiers = ["$40", "$45", "$50", "$59", "$68"];

const ticker = ["Soak", "Scrub", "Massage", "Polish", "Relax"];

export default function PedicureSection() {
  return (
    <section className="mt-section overflow-hidden bg-blush/45">
      {/* Slow scrolling word ribbon */}
      <div className="border-y border-rose/15 bg-rose py-3 text-paper">
        <div className="marquee flex w-max gap-10 whitespace-nowrap font-mono text-xs uppercase tracking-[0.3em]">
          {[...Array(4)].flatMap((_, k) =>
            ticker.map((w) => (
              <span key={`${k}-${w}`} className="flex items-center gap-10">
                {w} <span aria-hidden className="text-rose-soft">✿</span>
              </span>
            )),
          )}
        </div>
      </div>

      <div className="wrap grid gap-[clamp(2.5rem,5vw,5rem)] py-section lg:grid-cols-12 lg:items-center">
        {/* Photos */}
        <div className="relative mx-auto w-full max-w-lg lg:col-span-5 lg:max-w-none">
          <Reveal dir="mask">
            <ImageSlot
              src="/images/pedicure.jpg"
              alt="Feet soaking in a flower pedicure bath"
              aspect="aspect-[4/5]"
              className="rounded-t-full"
              sizes="(max-width: 1024px) 90vw, 40vw"
            />
          </Reveal>
          <Reveal
            dir="mask"
            delay={300}
            className="absolute -bottom-6 -right-2 w-[42%] sm:-right-6"
          >
            <ImageSlot
              src="/images/pedicure-2.jpg"
              alt="Fresh towel and pink tulips"
              aspect="aspect-square"
              className="rounded-full border-[6px] border-paper shadow-xl shadow-wine/10"
              sizes="20vw"
            />
          </Reveal>
          <Floral delay={0.4} className="absolute -left-6 -top-4 z-10 w-[clamp(5rem,9vw,8rem)] -rotate-12" />
        </div>

        {/* Copy */}
        <div className="lg:col-span-7">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-rose">Pedicures</p>
            <h2 className="mt-3 text-[clamp(2.5rem,5.5vw,5rem)] font-semibold leading-[0.95] tracking-[-0.04em]">
              Feet first.
              <br />
              <span className="text-rose">Unwind</span> while we work.
            </h2>
            <p className="mt-5 max-w-xl text-[clamp(1rem,1.3vw,1.15rem)] leading-relaxed text-muted">
              Sink into the chair, put your feet in warm water, and let the week go. Every
              pedicure is finished with quality polish from brands we trust.
            </p>
          </Reveal>

          {/* Steps */}
          <ol className="mt-10 grid gap-px overflow-hidden border border-rose/15 bg-rose/15 sm:grid-cols-2">
            {steps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 90} className="bg-paper/80 p-5">
                <span className="font-mono text-xs text-rose">0{i + 1}</span>
                <p className="mt-2 text-lg font-medium tracking-tight">{s.title}</p>
                <p className="mt-1 text-sm text-muted">{s.text}</p>
              </Reveal>
            ))}
          </ol>

          {/* Prices */}
          <Reveal className="mt-10 grid gap-8 sm:grid-cols-2">
            <ul className="text-sm">
              {featured.map((name) => {
                const s = findService(name);
                if (!s) return null;
                return (
                  <li key={name} className="flex justify-between gap-4 border-b border-rose/20 py-2.5">
                    <span>{name}</span>
                    <span className="font-mono text-wine">{s.cash}</span>
                  </li>
                );
              })}
            </ul>
            <div>
              <p className="text-sm font-medium">Spa Pedicure</p>
              <p className="text-xs text-muted">Five levels of pampering</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {spaTiers.map((p, i) => (
                  <span
                    key={p}
                    className="rounded-full border border-rose/30 bg-paper px-3 py-1 font-mono text-sm text-wine transition-colors hover:border-rose hover:bg-rose hover:text-paper"
                    style={{ opacity: 0.7 + i * 0.075 }}
                  >
                    {p}
                  </span>
                ))}
              </div>
              <Link
                href="/pricing#mani-pedi"
                className="group mt-5 inline-flex items-center gap-2 border-b border-ink pb-0.5 text-sm font-medium transition-colors hover:border-rose hover:text-rose"
              >
                Full pedicure menu
                <span className="transition-transform group-hover:translate-x-1" aria-hidden>→</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Brands */}
      <div className="wrap pb-section">
        <Reveal className="flex flex-wrap items-baseline justify-between gap-3 border-t border-rose/20 pt-8">
          <h3 className="text-[clamp(1.5rem,2.5vw,2rem)] font-semibold tracking-tight">Colors we trust</h3>
          <p className="text-sm text-muted">Professional products, every appointment.</p>
        </Reveal>
        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          {brands.map((b, i) => (
            <Reveal key={b.name} delay={i * 100}>
              <div className="group relative flex h-full flex-col justify-between overflow-hidden bg-paper p-6 transition-colors duration-500 hover:bg-wine sm:p-8">
                <span
                  aria-hidden
                  className="absolute -right-3 -top-3 text-6xl text-blush transition-all duration-700 group-hover:rotate-90 group-hover:text-rose/40"
                >
                  ✿
                </span>
                <p className="relative text-[clamp(3rem,6vw,5rem)] font-semibold leading-none tracking-[-0.05em] text-wine transition-colors duration-500 group-hover:text-rose-soft">
                  {b.name}
                </p>
                <p className="relative mt-6 font-mono text-xs uppercase tracking-wider text-muted transition-colors duration-500 group-hover:text-paper/70">
                  {b.detail}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
