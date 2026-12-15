"use client";
import { motion, useReducedMotion } from "motion/react";

interface Bar { label: string; pct: number; n: number; color: string }

/** Grafik batang SVG flat; batang tumbuh saat terlihat (motion). */
export function AnimatedBars({ data }: { data: Bar[] }) {
  const reduce = useReducedMotion();
  return (
    <svg viewBox="0 0 400 220" role="img" aria-label="Grafik batang sumber tekanan" className="mt-4 w-full">
      <line x1="40" y1="180" x2="390" y2="180" stroke="#9A8F89" strokeWidth="1" />
      {data.map((d, i) => {
        const h = (d.pct / 50) * 150;
        const x = 60 + i * 85;
        return (
          <g key={d.label}>
            <motion.rect
              x={x}
              width="55"
              rx="4"
              fill={d.color}
              initial={reduce ? false : { y: 180, height: 0 }}
              whileInView={{ y: 180 - h, height: h }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
            />
            <motion.text
              x={x + 27.5}
              y={172 - h}
              textAnchor="middle"
              fontSize="13"
              fontWeight="500"
              fill="#1B1416"
              initial={reduce ? false : { opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.6 + i * 0.12 }}
            >
              {d.pct}%
            </motion.text>
            <text x={x + 27.5} y="200" textAnchor="middle" fontSize="12" fill="#1B1416">{d.label}</text>
          </g>
        );
      })}
    </svg>
  );
}

export function AnimatedMeter({ value }: { value: number }) {
  const reduce = useReducedMotion();
  return (
    <div className="mt-4 h-3 w-full rounded-full border border-muted bg-ivory" aria-hidden>
      <motion.div
        className="h-full rounded-full bg-burgundy"
        initial={reduce ? false : { width: 0 }}
        whileInView={{ width: `${value}%` }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      />
    </div>
  );
}
