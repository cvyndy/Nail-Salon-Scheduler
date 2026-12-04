import Link from "next/link";
import ImageSlot from "./ImageSlot";
import Reveal from "./Reveal";
import Floral from "./Floral";
import { pedicures } from "../lib/salon";

const steps = [
  { title: "Warm soak", text: "Feet rest in a warm, fresh basin to soften and relax." },
  { title: "Scrub", text: "Gentle exfoliation smooths heels and rough spots." },
  { title: "Shape & care", text: "Nails trimmed and shaped, cuticles neatly tidied." },
  { title: "Massage & polish", text: "A soothing massage, then your color of choice." },
];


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
              pedicure is finished with the polish color of your choice.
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

          {/* Packages (from lib/salon.ts) */}
          <Reveal className="mt-10">
            <p className="font-mono text-[11px] uppercase tracking-wider text-muted">Five treatments</p>
            <ul className="mt-2">
              {pedicures.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/pedicures#${p.slug}`}
                    className="group flex items-baseline justify-between gap-4 border-b border-rose/20 py-3 transition-colors hover:text-rose"
                  >
                    <span className="transition-transform duration-300 group-hover:translate-x-1.5">
                      <span className="font-medium">{p.name}</span>
                      <span className="ml-3 hidden text-sm text-muted sm:inline">{p.tagline}</span>
                    </span>
                    <span className="shrink-0 font-mono text-wine group-hover:text-rose">{p.price}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/pedicures"
              className="group mt-6 inline-flex items-center gap-2 bg-wine px-5 py-3 text-sm font-medium text-paper transition-colors hover:bg-rose"
            >
              Explore pedicures & scents
              <span className="transition-transform group-hover:translate-x-1" aria-hidden>→</span>
            </Link>
          </Reveal>
        </div>
      </div>

    </section>
  );
}
