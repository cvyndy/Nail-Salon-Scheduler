import Image from "next/image";
import Link from "next/link";
import { salon } from "../lib/salon";

export default function Footer() {
  return (
    <footer className="mt-section bg-wine text-paper">
      {/* Logo, framed by a thin white ring like the logo's own edge */}
      <div className="flex flex-col items-center pt-14 text-center">
        <div className="rounded-full p-1.5 ring-1 ring-paper/30">
          <Image src="/images/logo.png" alt="Blissful Nails & Spa logo" width={112} height={112} className="h-28 w-28" />
        </div>
        <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.35em] text-paper/70">
          {salon.plaza} · Cherry Hill
        </p>
      </div>

      {/* Four centered columns in a narrower block, so they sit under the logo */}
      <div className="wrap">
        <div className="mx-auto grid max-w-6xl gap-x-16 gap-y-12 pt-14 pb-14 text-center text-sm sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-rose-soft">Address</p>
            <a href={salon.mapsHref} target="_blank" rel="noopener noreferrer" className="group mt-4 block">
              <p className="group-hover:text-rose-soft">{salon.plaza}</p>
              <p className="text-paper/70">{salon.street}</p>
              <p className="text-paper/70">{salon.city}</p>
            </a>
          </div>
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-rose-soft">Hours</p>
            {/* inline grid keeps days and times lined up while the block stays centered */}
            <dl className="mt-4 inline-grid grid-cols-[auto_auto] gap-x-4 gap-y-0.5 text-left">
              {salon.hours.map((h) => (
                <div key={h.days} className="contents">
                  <dt>{h.days}</dt>
                  <dd className="text-paper/70">{h.time}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-rose-soft">Contact</p>
            <a href={salon.phoneHref} className="mt-4 block hover:text-rose-soft">
              {salon.phone}
            </a>
            <p className="mt-2 text-paper/70">Walk-ins welcome</p>
            <p className="text-paper/70">Gift cards available</p>
          </div>
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-rose-soft">Pages</p>
            <ul className="mt-4 space-y-1">
              <li><Link href="/" className="hover:text-rose-soft">Home</Link></li>
              <li><Link href="/pedicures" className="hover:text-rose-soft">Pedicures</Link></li>
              <li><Link href="/pricing" className="hover:text-rose-soft">Pricing</Link></li>
              <li><Link href="/about" className="hover:text-rose-soft">About</Link></li>
            </ul>
          </div>
        </div>

        <p className="mx-auto max-w-6xl border-t border-paper/15 py-6 text-center font-mono text-xs text-paper/60">
          © {new Date().getFullYear()} {salon.name} · Cherry Hill, NJ
        </p>
      </div>
    </footer>
  );
}
