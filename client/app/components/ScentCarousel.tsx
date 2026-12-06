"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type Slide = { src: string; name: string };

/**
 * Rotating banner of scent pictures for one pedicure. Cross-fades every few seconds,
 * pauses while hovered, and the dots jump to a scent. No auto-rotate with reduced motion.
 * fit="contain" shows product shots whole on white; "cover" fills the frame with photos.
 */
export default function ScentCarousel({
  slides,
  fit = "cover",
  className = "",
  interval = 3200,
}: {
  slides: Slide[];
  fit?: "cover" | "contain";
  className?: string;
  interval?: number;
}) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  // Changing `turn` restarts the auto-rotate timer, so a click never gets skipped right away
  const [turn, setTurn] = useState(0);
  const go = (step: number) => {
    setActive((i) => (i + step + slides.length) % slides.length);
    setTurn((t) => t + 1);
  };
  const show = (i: number) => {
    setActive(i);
    setTurn((t) => t + 1);
  };

  useEffect(() => {
    if (paused || slides.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setActive((i) => (i + 1) % slides.length), interval);
    return () => window.clearInterval(id);
  }, [paused, slides.length, interval, turn]);

  return (
    <div
      className={`relative overflow-hidden ${fit === "contain" ? "bg-white" : "bg-blush"} ${className}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") go(-1);
        if (e.key === "ArrowRight") go(1);
      }}
      aria-roledescription="carousel"
    >
      {slides.map((s, i) => (
        <Image
          key={s.src}
          src={s.src}
          alt={`${s.name} scent`}
          fill
          sizes="(max-width: 1024px) 90vw, 30rem"
          className={`transition-[opacity,transform] duration-1000 ease-out ${
            fit === "contain" ? "object-contain p-[12%]" : "object-cover"
          } ${i === active ? "scale-100 opacity-100" : "scale-[1.04] opacity-0"}`}
          aria-hidden={i !== active}
        />
      ))}

      {/* Click anywhere on the picture for the next scent */}
      <button
        type="button"
        onClick={() => go(1)}
        aria-label="Next scent"
        className="absolute inset-0 cursor-pointer"
      />

      {/* Back / forward arrows */}
      {slides.length > 1 &&
        ([
          [-1, "Previous scent", "left-3", "M15 18l-6-6 6-6"],
          [1, "Next scent", "right-3", "M9 6l6 6-6 6"],
        ] as const).map(([step, label, side, d]) => (
          <button
            key={label}
            type="button"
            onClick={() => go(step)}
            aria-label={label}
            className={`absolute top-1/2 ${side} grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-paper/85 text-wine shadow-lg shadow-wine/10 backdrop-blur transition hover:scale-105 hover:bg-wine hover:text-paper`}
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d={d} />
            </svg>
          </button>
        ))}

      {/* Scent name + dots */}
      <div className="pointer-events-none absolute inset-x-0 bottom-4 flex flex-col items-center gap-2.5">
        <span
          key={active}
          className="page-in rounded-full bg-paper/90 px-4 py-1.5 text-sm font-medium text-wine shadow-lg shadow-wine/10 backdrop-blur"
          aria-live="polite"
        >
          ✿ {slides[active].name}
        </span>
        <div className="pointer-events-auto flex gap-1.5">
          {slides.map((s, i) => (
            <button
              key={s.src}
              type="button"
              aria-label={`Show ${s.name}`}
              onClick={() => show(i)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === active ? "w-5 bg-wine" : "w-1.5 bg-wine/30 hover:bg-wine/60"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
