"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";

const ROW_TOP = ["Cemas", "Lelah", "Kewalahan", "Sulit fokus", "Hilang motivasi", "Bingung memulai"];
const ROW_BOTTOM = ["Didengar", "Tenang", "Terarah", "Langkah kecil", "Ruang aman", "Tidak sendirian"];

function WordStrip({
  words,
  accentDot,
  className,
}: {
  words: string[];
  accentDot: string;
  className: string;
}) {
  return (
    <div className={`flex shrink-0 items-center whitespace-nowrap font-serif font-medium tracking-[-0.02em] ${className}`}>
      {words.map((word) => (
        <span key={word} className="inline-flex items-center">
          <span className="px-5 sm:px-8">{word}</span>
          <span aria-hidden className={`h-2 w-2 rounded-full ${accentDot}`} />
        </span>
      ))}
    </div>
  );
}

/**
 * Dua baris teks serif besar yang bergerak pelan terus-menerus ke arah berlawanan (GSAP).
 * Melambat halus saat kursor diarahkan, dan nonaktif otomatis jika prefers-reduced-motion aktif.
 */
export default function KineticType() {
  const sectionRef = useRef<HTMLElement>(null);
  const topRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const tweensRef = useRef<gsap.core.Tween[]>([]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!topRef.current || !bottomRef.current) return;

    const topTween = gsap.fromTo(
      topRef.current,
      { xPercent: 0 },
      { xPercent: -50, duration: 36, repeat: -1, ease: "none" }
    );

    const bottomTween = gsap.fromTo(
      bottomRef.current,
      { xPercent: -50 },
      { xPercent: 0, duration: 40, repeat: -1, ease: "none" }
    );

    tweensRef.current = [topTween, bottomTween];

    return () => {
      topTween.kill();
      bottomTween.kill();
      tweensRef.current = [];
    };
  }, []);

  const setSpeed = (scale: number) => {
    tweensRef.current.forEach((tween) => {
      gsap.to(tween, { timeScale: scale, duration: 0.4, ease: "power2.out" });
    });
  };

  return (
    <section
      ref={sectionRef}
      onMouseEnter={() => setSpeed(0.25)}
      onMouseLeave={() => setSpeed(1)}
      aria-label="Dari perasaan yang berat menuju langkah kecil"
      className="select-none overflow-hidden border-y border-muted/40 py-10 sm:py-14"
    >
      <p className="sr-only">
        Dari cemas, lelah, kewalahan, dan sulit fokus — menuju ruang aman yang didengar, tenang,
        terarah, dan langkah kecil.
      </p>

      <div aria-hidden className="space-y-3 sm:space-y-5">
        <div ref={topRef} className="flex w-max will-change-transform">
          <WordStrip
            words={ROW_TOP}
            accentDot="bg-burgundy"
            className="text-4xl text-ink sm:text-5xl lg:text-6xl"
          />
          <WordStrip
            words={ROW_TOP}
            accentDot="bg-burgundy"
            className="text-4xl text-ink sm:text-5xl lg:text-6xl"
          />
        </div>

        <div ref={bottomRef} className="flex w-max will-change-transform">
          <WordStrip
            words={ROW_BOTTOM}
            accentDot="bg-muted"
            className="text-4xl italic text-muted sm:text-5xl lg:text-6xl"
          />
          <WordStrip
            words={ROW_BOTTOM}
            accentDot="bg-muted"
            className="text-4xl italic text-muted sm:text-5xl lg:text-6xl"
          />
        </div>
      </div>
    </section>
  );
}
