"use client";
import { useEffect, useRef } from "react";

type VantaEffect = { destroy: () => void };

/**
 * Latar geometris tipis berbasis Vanta.js (NET) dengan palet Ivory Burgundy.
 * Nonaktif otomatis jika pengguna mengaktifkan prefers-reduced-motion atau WebGL tidak tersedia.
 */
export default function VantaBackground() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = containerRef.current;
    if (!el) return;

    let effect: VantaEffect | null = null;
    let cancelled = false;

    async function init() {
      try {
        const THREE = await import("three");
        const NET = (await import("vanta/dist/vanta.net.min")).default;
        if (cancelled || !containerRef.current) return;

        effect = NET({
          el: containerRef.current,
          THREE,
          mouseControls: true,
          touchControls: true,
          gyroControls: false,
          minHeight: 200.0,
          minWidth: 200.0,
          scale: 1.0,
          scaleMobile: 1.0,
          color: 0x6e1f2f,
          backgroundColor: 0xf8f5f0,
          points: 8.0,
          maxDistance: 22.0,
          spacing: 19.0,
          showDots: true,
        });
      } catch {
        // Fallback tenang ke latar solid #F8F5F0 jika WebGL tidak didukung
      }
    }

    init();

    return () => {
      cancelled = true;
      if (effect) effect.destroy();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden opacity-25"
    />
  );
}
