import type { Metadata } from "next";
import ImageSlot from "../components/ImageSlot";
import Reveal from "../components/Reveal";
import { serviceCount } from "../lib/salon";

export const metadata: Metadata = { title: "About · Blissful Nails & Spa" };

// TODO: replace with your real team
const team = [
  { name: "Owner Name", role: "Founder, lead technician" },
  { name: "Team Member", role: "Nail artist" },
  { name: "Team Member", role: "Pedicures" },
  { name: "Team Member", role: "Front desk" },
];

const facts = [
  [String(serviceCount), "Services on the menu"],
  ["7", "Days a week"],
  ["$7", "Services start at"],
  ["Walk-ins", "Always welcome"],
];

export default function AboutPage() {
  return (
    <>
      <div className="wrap pt-[clamp(2rem,5vw,4.5rem)]">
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
              Write your salon&apos;s story here: how it started, who started it, and why.
              Keep it short and specific. A real detail (the first chair you bought, the street
              you opened on) does more than any adjective.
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

      {/* Team */}
      <section className="wrap mt-section">
        <Reveal>
          <h2 className="text-[clamp(2rem,3.5vw,3rem)] font-semibold tracking-tight">Team</h2>
        </Reveal>
        <div className="mt-8 grid grid-cols-2 gap-x-2 gap-y-10 sm:gap-x-3 lg:grid-cols-4">
          {team.map((m, i) => (
            <Reveal key={i} delay={i * 100}>
              {/* Photos: public/images/team-1.jpg … team-4.jpg */}
              <ImageSlot
                src={`/images/team-${i + 1}.jpg`}
                alt={`${m.name} portrait`}
                label="Portrait — 4:5"
                aspect="aspect-[4/5]"
                tone={i % 2 ? "petal" : "blush"}
                sizes="(max-width: 1024px) 50vw, 25vw"
              />
              <p className="mt-3 font-medium">{m.name}</p>
              <p className="text-sm text-muted">{m.role}</p>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
