import Link from "next/link";
import { salon } from "../lib/salon";
import { FloralDivider } from "./Floral";

export default function Footer() {
  return (
    <footer className="mt-section bg-wine text-paper">
      <FloralDivider tone="light" className="w-[min(28rem,80%)] pt-10" />
      <div className="wrap grid gap-10 pt-14 pb-10 text-sm sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-mono text-xs uppercase text-rose-soft">Address</p>
          <a href={salon.mapsHref} target="_blank" rel="noopener noreferrer" className="group mt-3 block">
            <p className="group-hover:text-rose-soft">{salon.plaza}</p>
            <p className="text-paper/70">{salon.street}</p>
            <p className="text-paper/70">{salon.city}</p>
          </a>
        </div>
        <div>
          <p className="font-mono text-xs uppercase text-rose-soft">Hours</p>
          <dl className="mt-3 space-y-0.5">
            {salon.hours.map((h) => (
              <div key={h.days} className="flex gap-3">
                <dt className="w-20 shrink-0">{h.days}</dt>
                <dd className="text-paper/70">{h.time}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <p className="font-mono text-xs uppercase text-rose-soft">Contact</p>
          <a href={salon.phoneHref} className="mt-3 block hover:text-rose-soft">
            {salon.phone}
          </a>
          <p className="mt-3 text-paper/70">Walk-ins welcome</p>
          <p className="text-paper/70">Gift cards available</p>
        </div>
        <div>
          <p className="font-mono text-xs uppercase text-rose-soft">Pages</p>
          <ul className="mt-3 space-y-1">
            <li><Link href="/" className="hover:text-rose-soft">Home</Link></li>
            <li><Link href="/pedicures" className="hover:text-rose-soft">Pedicures</Link></li>
            <li><Link href="/pricing" className="hover:text-rose-soft">Pricing</Link></li>
            <li><Link href="/about" className="hover:text-rose-soft">About</Link></li>
          </ul>
        </div>
      </div>
      <div className="wrap flex justify-between border-t border-paper/10 py-5 font-mono text-xs text-paper/60">
        <span>© {new Date().getFullYear()} {salon.name}</span>
        <span>Cherry Hill, NJ</span>
      </div>
    </footer>
  );
}
