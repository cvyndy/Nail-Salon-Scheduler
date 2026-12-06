import type { Metadata } from "next";
import ImageSlot from "../components/ImageSlot";
import Reveal from "../components/Reveal";
import Floral from "../components/Floral";
import { serviceCount } from "../lib/salon";

export const metadata: Metadata = { title: "About · Blissful Nails & Spa" };

const facts = [
  [String(serviceCount), "Services on the menu"],
  ["7", "Days a week"],
  ["$3", "Services start at"],
  ["Walk-ins", "Always welcome"],
];

export default function AboutPage() {
  return (
    <>
      <div className="wrap relative pt-[clamp(2rem,5vw,4.5rem)]">
        <Floral className="absolute right-[clamp(1rem,4vw,3rem)] top-2 hidden w-[clamp(5rem,9vw,8rem)] -scale-x-100 sm:block" />
        <Reveal>
          <h1 className="text-[clamp(3rem,9vw,8rem)] font-semibold leading-[0.9] tracking-[-0.05em]">
            About<span className="text-rose">.</span>
          </h1>
        </Reveal>

        {/* Intro statement */}
        <Reveal delay={150}>
          <p className="mt-[clamp(2rem,4vw,3.5rem)] max-w-5xl text-[clamp(1.5rem,3.2vw,2.75rem)] leading-[1.15] tracking-tight">
            Blissful Nails &amp; Spa is a nail salon and spa in{" "}
            <span className="text-rose">Crossroad Plaza, Cherry Hill</span>. Nails, pedicures
            and waxing, seven days a week. Walk in any time.
          </p>
        </Reveal>

        {/* Image pair */}
        <div className="mt-[clamp(2.5rem,5vw,4rem)] grid gap-2 sm:gap-3 md:grid-cols-12">
          {/* Photos: public/images/about-salon.jpg, about-owner.jpg */}
          <Reveal dir="mask" className="md:col-span-8">
            <ImageSlot src="/images/about-salon.jpg" alt="Salon interior" label="Storefront — wide" aspect="aspect-[4/3] md:aspect-auto md:h-full" />
          </Reveal>
          <Reveal dir="mask" delay={150} className="md:col-span-4">
            <ImageSlot src="/images/about-owner.jpg" alt="Spa facial treatment" label="Owner portrait — 3:4" aspect="aspect-[3/4]" tone="petal" />
          </Reveal>
        </div>

        {/* Story */}
        <div className="mt-section grid gap-6 lg:grid-cols-12">
          <Reveal dir="left" className="lg:col-span-4">
            <h2 className="font-mono text-sm uppercase text-rose">Our story</h2>
          </Reveal>
          <Reveal dir="right" className="space-y-5 text-[clamp(1rem,1.5vw,1.2rem)] leading-relaxed lg:col-span-7">
            <p>
              Founded in 2017 by owner Kim Nguyen, Blissful Nails & Spa was created to give every guest a calm, welcoming place to unwind and leave feeling their best. Kim brings an artist's eye to every set, with a special love for mesmerizing cat-eye finishes, high-shine chrome, and elegant minimalist designs that let natural beauty shine.
            </p>
            <p>
              A second paragraph can cover how you work today: the services you&apos;re known
              for, the products you use, and who you love seeing walk through the door.
            </p>
          </Reveal>
        </div>
      </div>

      {/* Facts — wine band for contrast */}
      <section className="mt-section bg-wine text-paper">
        <dl className="wrap grid grid-cols-2 lg:grid-cols-4">
          {facts.map(([n, label], i) => (
            <Reveal
              key={label}
              delay={i * 100}
              className="border-paper/15 py-[clamp(2rem,4vw,3.5rem)] pr-4 lg:border-r lg:pl-6 lg:first:pl-0 lg:last:border-0"
            >
              <dt className="text-[clamp(2.5rem,5vw,4.5rem)] font-semibold leading-none tracking-[-0.04em] text-rose-soft">
                {n}
              </dt>
              <dd className="mt-3 text-sm text-paper/70">{label}</dd>
            </Reveal>
          ))}
        </dl>
      </section>

    </>
  );
}
