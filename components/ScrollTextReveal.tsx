"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface Segment {
  text: string;
  accent?: boolean;
}

const SEGMENTS: Segment[] = [
  { text: "Kamu tidak harus menyelesaikan semuanya hari ini. Cukup mulai dari" },
  { text: "satu cerita kecil,", accent: true },
  { text: "di ruang yang tenang," },
  { text: "tanpa dihakimi.", accent: true },
];

/**
 * Kalimat empatik besar yang warnanya menyala/menegas kata demi kata saat di-scroll (GSAP ScrollTrigger).
 * Langsung tampil penuh jika pengguna mengaktifkan prefers-reduced-motion.
 */
export default function ScrollTextReveal() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = sectionRef.current;
    if (!el) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const words = el.querySelectorAll<HTMLSpanElement>("[data-word]");
      gsap.fromTo(
        words,
        { opacity: 0.2 },
        {
          opacity: 1,
          stagger: 0.08,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top 80%",
            end: "bottom 45%",
            scrub: 0.6,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Pesan pengantar"
      className="mx-auto max-w-5xl py-10 text-center sm:py-16 lg:py-24"
    >
      <p className="eyebrow">Satu langkah saja</p>
      <p className="font-serif text-3xl font-medium leading-[1.2] tracking-[-0.015em] text-ink sm:text-5xl lg:text-[56px]">
        {SEGMENTS.map((seg, sIdx) => (
          <span key={sIdx}>
            {seg.text.split(" ").map((word, wIdx) => (
              <span
                key={`${sIdx}-${wIdx}`}
                data-word
                className={`inline-block pr-[0.28em] ${seg.accent ? "text-burgundy" : "text-ink"}`}
              >
                {word}
              </span>
            ))}
          </span>
        ))}
      </p>
    </section>
  );
}
