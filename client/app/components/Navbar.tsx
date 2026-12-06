"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { salon } from "../lib/salon";

const links = [
  { href: "/", label: "Home" },
  { href: "/pedicures", label: "Pedicures" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Add a border + shadow once the page is scrolled
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 bg-paper/85 backdrop-blur-md transition-[border-color,box-shadow] duration-300 ${
        scrolled ? "border-b border-line shadow-[0_1px_12px_rgba(0,0,0,0.04)]" : "border-b border-transparent"
      }`}
    >
      <nav className="wrap flex h-16 items-center justify-between">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="group flex items-center gap-2.5 text-base font-semibold tracking-tight"
        >
          <Image
            src="/images/logo.png"
            alt=""
            width={40}
            height={40}
            priority
            className="h-10 w-10 transition-transform duration-500 group-hover:rotate-[-8deg]"
          />
          <span>
            Blissful <span className="font-normal text-muted">Nails &amp; Spa</span>
          </span>
        </Link>

        <button
          className="text-sm font-medium md:hidden"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>

        <ul
          className={`${open ? "menu-in flex" : "hidden"} absolute inset-x-0 top-16 flex-col border-b border-line bg-paper px-[clamp(1rem,3.5vw,3rem)] py-2 md:static md:flex md:flex-row md:items-center md:gap-8 md:border-0 md:bg-transparent md:p-0`}
        >
          {links.map(({ href, label }) => {
            const active = pathname === href;
            return (
              <li key={href} className="border-b border-line last:border-0 md:border-0">
                <Link
                  href={href}
                  onClick={() => setOpen(false)}
                  className={`group relative block py-3 text-sm transition-colors md:py-1 ${
                    active ? "text-ink" : "text-muted hover:text-ink"
                  }`}
                >
                  {label}
                  {/* underline that grows on hover, stays for the active page */}
                  <span
                    className={`absolute bottom-0 left-0 hidden h-px bg-rose transition-all duration-300 md:block ${
                      active ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>
              </li>
            );
          })}
          <li>
            {/* Book = call the salon (opens the phone dialer on mobile) */}
            <a
              href={salon.phoneHref}
              onClick={() => setOpen(false)}
              aria-label={`Book by phone: ${salon.phone}`}
              className="group my-3 inline-flex items-center gap-2 bg-wine px-4 py-2 text-sm text-paper transition-colors hover:bg-rose md:my-0"
            >
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <path
                  d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Book
              <span className="hidden text-paper/70 lg:inline">· {salon.phone}</span>
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
