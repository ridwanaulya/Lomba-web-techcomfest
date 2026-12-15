"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";

/** Animasi masuk hero dengan GSAP: anak langsung muncul berurutan. */
export default function HeroIntro({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.from("[data-hero]", { opacity: 0, y: 24, duration: 0.8, stagger: 0.12, ease: "power3.out" });
    }, ref);
    return () => ctx.revert();
  }, []);

  return <div ref={ref} className={className}>{children}</div>;
}
