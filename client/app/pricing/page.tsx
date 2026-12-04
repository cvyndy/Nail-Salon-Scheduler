import type { Metadata } from "next";
import ImageSlot from "../components/ImageSlot";
import Reveal from "../components/Reveal";
import Floral, { FloralDivider } from "../components/Floral";
import { menu as salonMenu, salon, type MenuItem } from "../lib/salon";

export const metadata: Metadata = { title: "Pricing · Blissful Nails & Spa" };

// Never pre-render at build time — always ask the Flask API for the latest prices.
export const dynamic = "force-dynamic";

type ApiService = { service_id?: string; service_name: string; price: number | string };

const API_URL = process.env.API_URL ?? "http://127.0.0.1:5000";

/** Shared 3-column grid for every price row: service name | cash | card */
const ROW = "grid grid-cols-[1fr_minmax(4.5rem,auto)_minmax(4.5rem,auto)] gap-x-4 sm:gap-x-6";

/**
 * Uses the menu in lib/salon.ts. If the Flask `services` table has rows, those are
 * shown instead (as one "Services" list) so prices can later be managed from the database.
 */
async function getMenu(): Promise<Record<string, MenuItem[]>> {
  try {
    const res = await fetch(`${API_URL}/service`, { cache: "no-store" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const services: ApiService[] = await res.json();
    if (!Array.isArray(services) || services.length === 0) return salonMenu;
    return {
      Services: services.map((s) => ({
        name: s.service_name,
        cash: `$${Number(s.price).toFixed(2).replace(/\.00$/, "")}`,
        card: "",
      })),
    };
  } catch {
    return salonMenu;
  }
}

export default async function PricingPage() {
  const menu = await getMenu();

  return (
    <div className="wrap relative pt-[clamp(2rem,5vw,4.5rem)]">
      <Floral className="absolute right-[clamp(1rem,4vw,3rem)] top-2 hidden w-[clamp(5rem,9vw,8rem)] rotate-6 sm:block" />
      <Reveal as="span" className="block">
        <h1 className="text-[clamp(3rem,9vw,8rem)] font-semibold leading-[0.9] tracking-[-0.05em]">
          Pricing<span className="text-rose">.</span>
        </h1>
      </Reveal>

      <div className="mt-8 w-[min(26rem,80%)]">
        <FloralDivider />
      </div>

      <div className="mt-[clamp(2rem,5vw,4rem)] grid gap-12 lg:grid-cols-12">
        <aside className="lg:col-span-4 xl:col-span-3">
          <Reveal dir="left" className="lg:sticky lg:top-24">
            <p className="max-w-sm text-muted">
              Prices are listed for cash and card. Prices marked &ldquo;&amp; up&rdquo;
              depend on length, shape and design. We&apos;ll confirm the price before we start.
            </p>

            {/* Jump links to each category */}
            <nav className="mt-6 flex max-w-sm flex-wrap gap-2 text-sm">
              {Object.keys(menu).map((c) => (
                <a
                  key={c}
                  href={`#${c.toLowerCase().replace(/[^a-z]+/g, "-")}`}
                  className="border border-ink/15 px-3 py-1.5 transition-colors hover:border-rose hover:text-rose"
                >
                  {c}
                </a>
              ))}
            </nav>

            {/* Photo: public/images/pricing.jpg */}
            <ImageSlot
              src="/images/pricing.jpg"
              alt="Manicured nails"
              aspect="aspect-[4/5]"
              className="mt-8 hidden max-w-sm lg:block"
            />
            <ul className="mt-8 max-w-sm space-y-2 bg-wine p-6 text-sm text-paper">
              <li className="font-mono text-xs uppercase text-rose-soft">Good to know</li>
              <li>Walk-ins welcome!</li>
              <li>Gift cards available.</li>
              <li>
                Questions? Call{" "}
                <a href={salon.phoneHref} className="underline underline-offset-2 hover:text-rose-soft">
                  {salon.phone}
                </a>
              </li>
            </ul>
          </Reveal>
        </aside>

        <div className="grid gap-x-10 gap-y-14 lg:col-span-8 xl:col-span-9 xl:grid-cols-2">
          {Object.entries(menu).map(([category, items], i) => (
            <Reveal
              as="section"
              key={category}
              delay={(i % 2) * 80}
              className="scroll-mt-24"
            >
              <div id={category.toLowerCase().replace(/[^a-z]+/g, "-")} className="scroll-mt-24" />
              {/* Header row: category name + Cash / Card column labels */}
              <div className={`${ROW} items-end border-b-2 border-wine pb-3`}>
                <div className="flex items-baseline gap-4">
                  <span className="font-mono text-xs text-rose">0{i + 1}</span>
                  <h2 className="text-[clamp(1.5rem,2.2vw,1.9rem)] font-semibold tracking-tight">{category}</h2>
                </div>
                <span className="text-right font-mono text-[11px] uppercase tracking-wider text-muted">Cash</span>
                <span className="text-right font-mono text-[11px] uppercase tracking-wider text-muted">Card</span>
              </div>
              <ul>
                {items.map((s) => (
                  <li
                    key={s.name}
                    className={`${ROW} group items-baseline border-b border-line py-3.5 transition-colors hover:bg-blush/40`}
                  >
                    <span className="transition-transform duration-300 group-hover:translate-x-2">
                      <span className="block text-[clamp(1rem,1.3vw,1.1rem)]">{s.name}</span>
                      {s.note && <span className="mt-0.5 block text-xs text-muted">{s.note}</span>}
                    </span>
                    <span className="text-right font-mono text-sm tabular-nums text-wine group-hover:text-rose">
                      {s.cash}
                    </span>
                    <span className="text-right font-mono text-sm tabular-nums text-wine group-hover:text-rose">
                      {s.card || <span className="text-muted/60">—</span>}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
