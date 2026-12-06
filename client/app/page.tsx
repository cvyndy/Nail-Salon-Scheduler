import Image from "next/image";
import Link from "next/link";
import ImageSlot from "./components/ImageSlot";
import Reveal from "./components/Reveal";
import Floral, { FloralDivider, Petals } from "./components/Floral";
import PedicureSection from "./components/PedicureSection";

const services = [
  { name: "Mani & Pedi", detail: "Manicures, gel, pedicures, spa pedicures", from: 18 },
  { name: "Acrylic Nails", detail: "Full sets, refills, gel color", from: 30 },
  { name: "Dip Powder", detail: "Colors, French, ombre", from: 39 },
  { name: "UV Gel Nails", detail: "Builder gel, pink & white, poly-gel", from: 48 },
  { name: "Waxing", detail: "Brows and face to full body", from: 7 },
];

const facts = [
  ["Open", "7 days a week"],
  ["Walk-ins", "Welcome"],
  ["Gift cards", "Available"],
  ["Location", "Crossroad Plaza, Cherry Hill"],
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      {/* Split layout: text left, photo fills the right side at full screen height */}
      <section className="wrap relative grid gap-6 pt-4 lg:min-h-[min(calc(100svh-4rem),54rem)] lg:grid-cols-2 lg:gap-10 lg:pb-4">
        <Petals />
        <div className="flex flex-col justify-center gap-[clamp(2.5rem,5vw,4rem)] py-[clamp(1.5rem,4vw,3rem)]">
          <div>
            <h1 className="text-[clamp(3rem,6.5vw,7.5rem)] font-semibold leading-[0.88] tracking-[-0.05em]">
              <Reveal as="span" className="block">Blissful</Reveal>
              <Reveal as="span" className="block" delay={120}>
                Nails <span className="text-rose">&amp; Spa.</span>
              </Reveal>
            </h1>
            <Reveal delay={250}>
              <p className="mt-6 max-w-md text-[clamp(1rem,1.3vw,1.2rem)] leading-snug text-muted">
                Manicures, pedicures, acrylics, dip powder and waxing at Crossroad Plaza in
                Cherry Hill, NJ. Walk-ins always welcome.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/pricing"
                  className="group inline-flex items-center gap-2 bg-wine px-5 py-3 text-sm font-medium text-paper transition-colors hover:bg-rose"
                >
                  View services & prices
                  <span className="transition-transform group-hover:translate-x-1" aria-hidden>→</span>
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center border border-ink/20 px-5 py-3 text-sm font-medium transition-colors hover:border-rose hover:text-rose"
                >
                  About us
                </Link>
              </div>
            </Reveal>
          </div>

          <dl className="grid grid-cols-2 border-t border-line text-sm">
            {facts.map(([k, v], i) => (
              <Reveal
                key={k}
                delay={300 + i * 80}
                className="border-b border-line py-4 pr-4 odd:border-r odd:pr-4 even:pl-4"
              >
                <dt className="font-mono text-xs uppercase text-muted">{k}</dt>
                <dd className="mt-1">{v}</dd>
              </Reveal>
            ))}
          </dl>
        </div>

        {/* Photo collage with flowers growing out of it.
            Photos: public/images/hero.jpg, service.jpg, gallery-5.jpg, gallery-1.jpg */}
        <div className="relative lg:py-4">
          <div className="grid grid-cols-2 gap-2 sm:gap-3 lg:h-full lg:min-h-[34rem] lg:grid-cols-5 lg:grid-rows-6">
            <Reveal dir="mask" delay={100} className="col-span-2 lg:col-span-3 lg:row-span-4">
              <ImageSlot
                src="/images/hero.jpg"
                alt="Manicure in progress"
                aspect="aspect-[4/3] lg:aspect-auto lg:h-full"
                sizes="(max-width: 1024px) 100vw, 30vw"
                priority
              />
            </Reveal>
            <Reveal dir="mask" delay={250} className="lg:col-span-2 lg:row-span-3">
              <ImageSlot
                src="/images/service.jpg"
                alt="Pink manicure"
                aspect="aspect-square lg:aspect-auto lg:h-full"
                tone="petal"
                sizes="(max-width: 1024px) 50vw, 20vw"
                priority
              />
            </Reveal>
            <Reveal dir="mask" delay={400} className="lg:col-span-2 lg:row-span-3">
              <ImageSlot
                src="/images/gallery-5.jpg"
                alt="Hot stone massage"
                aspect="aspect-square lg:aspect-auto lg:h-full"
                sizes="(max-width: 1024px) 50vw, 20vw"
              />
            </Reveal>
            <Reveal dir="mask" delay={550} className="hidden lg:col-span-3 lg:row-span-2 lg:block">
              <ImageSlot
                src="/images/gallery-1.jpg"
                alt="Soft pink nails"
                aspect="lg:aspect-auto lg:h-full"
                sizes="30vw"
              />
            </Reveal>
          </div>

          {/* Rotating badge where the photos meet */}
          <div className="absolute left-1/2 top-[58%] z-10 hidden h-36 w-36 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-paper shadow-lg shadow-wine/15 sm:flex lg:left-[60%] lg:top-[66%] lg:h-40 lg:w-40">
            <svg viewBox="0 0 100 100" className="spin-slow absolute inset-0 h-full w-full">
              <defs>
                <path id="badge-circle" d="M50 50 m-43 0 a43 43 0 1 1 86 0 a43 43 0 1 1 -86 0" />
              </defs>
              <text className="fill-wine font-mono text-[7px] uppercase">
                <textPath href="#badge-circle" textLength="268" lengthAdjust="spacing">
                  Cherry Hill, NJ • Walk-ins welcome • Open 7 days •
                </textPath>
              </text>
            </svg>
            <Image
              src="/images/logo.png"
              alt="Blissful Nails & Spa logo"
              width={96}
              height={96}
              className="h-[68%] w-[68%]"
            />
          </div>

          {/* Flowers spilling out of the collage */}
          <Floral
            delay={0.6}
            className="absolute -bottom-6 -left-8 z-20 w-[clamp(6rem,11vw,11rem)] lg:-left-16"
          />
          <Floral
            delay={1.1}
            className="absolute -right-3 -top-10 z-20 w-[clamp(5rem,8vw,8.5rem)] -scale-x-100 rotate-[200deg] sm:-right-6"
          />
        </div>
      </section>

      {/* Services — dark wine band for contrast */}
      <section className="relative mt-section overflow-hidden bg-wine py-section text-paper">
        <div className="wrap relative grid gap-10 lg:grid-cols-12">
          {/* Photo stretches to match the height of the list beside it */}
          <Reveal dir="left" className="flex flex-col lg:col-span-4">
            <h2 className="text-[clamp(2rem,3.5vw,3rem)] font-semibold tracking-tight">Services</h2>
            <p className="mt-3 max-w-xs text-paper/70">
              Everything starts with shaping and cuticle care. Full menu on the pricing page.
            </p>
            {/* Photo: public/images/service.jpg */}
            <ImageSlot
              src="/images/service.jpg"
              alt="Close-up of a manicure"
              label="Detail shot"
              aspect="aspect-[16/10] lg:aspect-auto"
              className="mt-6 lg:min-h-[14rem] lg:flex-1"
              sizes="(max-width: 1024px) 100vw, 33vw"
            />
          </Reveal>

          <ol className="border-t border-paper/15 lg:col-span-8">
            {services.map((s, i) => (
              <Reveal as="li" key={s.name} dir="right" delay={i * 90}>
                <Link
                  href="/pricing"
                  className="group grid grid-cols-[2rem_1fr] items-baseline gap-x-4 gap-y-2 border-b border-paper/15 py-6 transition-colors hover:text-rose-soft sm:grid-cols-[2.5rem_1fr_auto]"
                >
                  <span className="font-mono text-xs text-rose-soft">0{i + 1}</span>
                  <span>
                    <span className="block text-[clamp(1.6rem,3.2vw,2.6rem)] font-medium tracking-tight transition-transform duration-300 group-hover:translate-x-2">
                      {s.name}
                    </span>
                    <span className="mt-1 block text-sm text-paper/60">{s.detail}</span>
                  </span>
                  <span className="col-start-2 font-mono text-sm sm:col-start-auto">
                    from ${s.from}
                    <span className="ml-3 inline-block transition-transform group-hover:translate-x-1" aria-hidden>→</span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Pedicures */}
      <PedicureSection />

      {/* Gallery */}
      <FloralDivider className="mt-section w-[min(32rem,85%)]" />
      <section className="wrap mt-section">
        <Reveal className="flex items-baseline justify-between">
          <h2 className="text-[clamp(2rem,3.5vw,3rem)] font-semibold tracking-tight">Recent work</h2>
          <span className="font-mono text-xs text-muted">Swap in your photos</span>
        </Reveal>
        {/* Photos: public/images/gallery-1.jpg … gallery-5.jpg */}
        <div className="mt-8 grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-4 lg:grid-rows-2">
          <Reveal dir="mask" className="col-span-2 lg:row-span-2">
            <ImageSlot src="/images/gallery-1.jpg" alt="Gallery 1" aspect="aspect-square lg:aspect-auto lg:h-full" />
          </Reveal>
          {[2, 3, 4, 5].map((n, i) => (
            <Reveal key={n} dir="mask" delay={120 + i * 100}>
              <ImageSlot src={`/images/gallery-${n}.jpg`} alt={`Gallery ${n}`} aspect="aspect-square" tone={n % 2 ? "petal" : "blush"} />
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
