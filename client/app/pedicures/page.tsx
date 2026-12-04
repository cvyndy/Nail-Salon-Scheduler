import type { Metadata } from "next";
import { Fragment } from "react";
import ImageSlot from "../components/ImageSlot";
import Reveal from "../components/Reveal";
import Floral, { FloralDivider, Petals } from "../components/Floral";
import { pedicureExtras, pedicures, salon } from "../lib/salon";

export const metadata: Metadata = {
  title: "Pedicures · Blissful Nails & Spa",
  description:
    "Classic, Luxury, Deluxe, Volcano and Paradise Bomb spa pedicures at Blissful Nails & Spa in Cherry Hill, NJ.",
};

/** Items separated by little blossoms */
function Flow({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <p className={`flex flex-wrap items-center gap-x-3 gap-y-1.5 ${className}`}>
      {items.map((x, i) => (
        <Fragment key={x}>
          {i > 0 && (
            <span aria-hidden className="text-[0.7em] text-rose/70">
              ✿
            </span>
          )}
          <span>{x}</span>
        </Fragment>
      ))}
    </p>
  );
}

export default function PedicuresPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-[radial-gradient(70%_80%_at_50%_0%,var(--blush),transparent_75%)]">
        <Petals />
        <Floral delay={0.1} className="absolute -left-6 bottom-0 w-[clamp(6rem,12vw,11rem)]" />
        <Floral
          delay={0.5}
          className="absolute -right-4 bottom-4 w-[clamp(5rem,10vw,9rem)] -scale-x-100"
        />

        <div className="wrap relative py-[clamp(4rem,9vw,8rem)] text-center">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.35em] text-rose">The pedicure menu</p>
            <h1 className="mx-auto mt-5 max-w-4xl text-[clamp(3rem,8vw,7rem)] font-semibold leading-[0.92] tracking-[-0.05em]">
              Pedicures, made <span className="text-rose">blissful.</span>
            </h1>
            <p className="mx-auto mt-6 max-w-lg text-[clamp(1rem,1.4vw,1.2rem)] leading-relaxed text-muted">
              Warm water, soft scents, and a little time just for you. Choose a treatment, pick
              your scent, and let the day melt away.
            </p>
          </Reveal>

          <Reveal delay={200}>
            <nav className="mx-auto mt-10 flex max-w-3xl flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm">
              {pedicures.map((p, i) => (
                <Fragment key={p.slug}>
                  {i > 0 && <span aria-hidden className="text-rose/50">✿</span>}
                  <a
                    href={`#${p.slug}`}
                    className="border-b border-transparent pb-0.5 transition-colors hover:border-rose hover:text-rose"
                  >
                    {p.name.replace(" Pedicure", "")}
                  </a>
                </Fragment>
              ))}
            </nav>
          </Reveal>
        </div>
      </section>

      {/* Treatments */}
      <div className="wrap mt-[clamp(2rem,4vw,3rem)]">
        {pedicures.map((p, i) => {
          const flip = i % 2 === 1;
          return (
            <Fragment key={p.slug}>
              {i > 0 && <FloralDivider className="my-[clamp(3.5rem,7vw,6rem)] w-[min(36rem,90%)]" />}

              <article
                id={p.slug}
                className="grid scroll-mt-24 items-center gap-[clamp(2.5rem,6vw,6rem)] lg:grid-cols-2"
              >
                {/* Arch photo with a price seal and a sprig */}
                <Reveal dir="up" className={`relative mx-auto w-full max-w-md ${flip ? "lg:order-2" : ""}`}>
                  <div className="rounded-t-full bg-blush/50 p-3">
                    <ImageSlot
                      src={p.image}
                      alt={p.name}
                      aspect="aspect-[4/5]"
                      fit={p.imageFit}
                      className={`rounded-t-full ${p.imageFit === "contain" ? "bg-paper!" : ""}`}
                      sizes="(max-width: 1024px) 90vw, 30rem"
                    />
                  </div>
                  <div
                    className={`absolute top-[18%] flex h-[clamp(5.5rem,9vw,7rem)] w-[clamp(5.5rem,9vw,7rem)] flex-col items-center justify-center rounded-full bg-rose text-paper shadow-xl shadow-rose/25 ${
                      flip ? "-left-3 sm:-left-8" : "-right-3 sm:-right-8"
                    }`}
                  >
                    <span className="text-[clamp(1.4rem,2.4vw,1.9rem)] font-semibold leading-none tracking-tight">
                      {p.price}
                    </span>
                    <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.2em] text-paper/75">cash</span>
                  </div>
                  <Floral
                    delay={0.3}
                    className={`absolute -bottom-6 w-[clamp(5rem,9vw,7.5rem)] ${
                      flip ? "-right-8 -scale-x-100" : "-left-10"
                    }`}
                  />
                </Reveal>

                {/* Words */}
                <Reveal dir={flip ? "left" : "right"} className={flip ? "lg:order-1" : ""}>
                  <p className="font-mono text-xs uppercase tracking-[0.3em] text-rose">No. 0{i + 1}</p>
                  <h2 className="mt-3 text-[clamp(2.25rem,4.5vw,4rem)] font-semibold leading-[0.95] tracking-[-0.04em]">
                    {p.name}
                  </h2>
                  <p className="mt-3 text-[clamp(1.1rem,1.6vw,1.35rem)] text-rose">{p.tagline}</p>
                  {p.description && (
                    <p className="mt-5 max-w-xl leading-relaxed text-muted">{p.description}</p>
                  )}

                  <div className="mt-8">
                    <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted">The ritual</p>
                    <Flow items={p.includes} className="mt-3 text-[clamp(1rem,1.3vw,1.1rem)]" />
                  </div>

                  {p.brand && (
                    <p className="mt-6 text-sm text-muted">
                      Made with <span className="text-wine">{p.brand}</span>
                    </p>
                  )}

                  {p.scents && (
                    <div className="mt-8">
                      <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted">
                        Choose your scent
                      </p>
                      {p.scents.some((s) => s.text) ? (
                        <dl className="mt-4 grid gap-x-8 gap-y-4 sm:grid-cols-2">
                          {p.scents.map((s) => (
                            <div key={s.name}>
                              <dt className="font-medium">{s.name}</dt>
                              {s.text && <dd className="mt-0.5 text-sm leading-snug text-muted">{s.text}</dd>}
                            </div>
                          ))}
                        </dl>
                      ) : (
                        <Flow items={p.scents.map((s) => s.name)} className="mt-3 text-muted" />
                      )}
                    </div>
                  )}
                </Reveal>
              </article>
            </Fragment>
          );
        })}
      </div>

      {/* Little extras */}
      <section className="wrap mt-section">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] bg-blush/50 px-6 py-[clamp(3rem,6vw,5rem)] sm:px-12">
            <Floral className="absolute -right-6 -top-6 w-[clamp(6rem,11vw,10rem)] rotate-[200deg] -scale-x-100" />
            <Floral delay={0.4} className="absolute -bottom-10 -left-8 w-[clamp(5rem,9vw,8rem)]" />

            <div className="relative mx-auto max-w-2xl text-center">
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-rose">Add a little extra</p>
              <h2 className="mt-3 text-[clamp(2rem,4vw,3.25rem)] font-semibold tracking-[-0.04em]">
                Something more?
              </h2>
            </div>

            <ul className="relative mx-auto mt-10 max-w-xl">
              {pedicureExtras.map((x) => (
                <li key={x.name} className="py-3">
                  <div className="flex items-baseline gap-3">
                    <span className="text-[clamp(1.05rem,1.5vw,1.25rem)]">{x.name}</span>
                    <span aria-hidden className="flex-1 border-b border-dotted border-rose/40" />
                    <span className="font-mono text-wine">{x.price}</span>
                  </div>
                  {x.text && <p className="mt-1 text-sm text-muted">{x.text}</p>}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>

      {/* Closing */}
      <section className="wrap mt-section text-center">
        <FloralDivider className="w-[min(30rem,85%)]" />
        <Reveal>
          <p className="mt-10 text-[clamp(2rem,4.5vw,3.75rem)] font-semibold leading-tight tracking-[-0.04em]">
            Walk-ins always <span className="text-rose">welcome.</span>
          </p>
          <p className="mt-3 text-muted">
            {salon.plaza} · {salon.street}, {salon.city}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href={salon.phoneHref}
              className="rounded-full bg-wine px-7 py-3 text-sm font-medium text-paper transition-colors hover:bg-rose"
            >
              Call {salon.phone}
            </a>
            <a
              href={salon.mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-wine/25 px-7 py-3 text-sm font-medium transition-colors hover:border-rose hover:text-rose"
            >
              Get directions
            </a>
          </div>
        </Reveal>
      </section>
    </>
  );
}
