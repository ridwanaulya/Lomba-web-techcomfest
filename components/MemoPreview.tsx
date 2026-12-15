"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";

const PREVIEW_TAGS = ["Cemas", "Kewalahan tugas", "Sulit fokus"];

const PREVIEW_ROWS = [
  { label: "Durasi", value: "Lebih dari 2 minggu" },
  { label: "Pemicu utama", value: "Beban akademik / tugas" },
  { label: "Dampak harian", value: "Sulit tidur, kuliah terganggu" },
];

/** Pratinjau mini hasil Memo Cerita di sisi kanan Hero (GSAP entrance). */
export default function MemoPreview() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.from("[data-memo-row]", {
        opacity: 0,
        y: 14,
        duration: 0.65,
        stagger: 0.1,
        delay: 0.35,
        ease: "power3.out",
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <aside
      ref={ref}
      aria-label="Contoh hasil Ringkasan Cerita Pribadi"
      className="card space-y-5"
    >
      <div data-memo-row className="flex items-center justify-between border-b border-muted/40 pb-4">
        <div>
          <p className="eyebrow !mb-1">Contoh hasil</p>
          <h2 className="font-serif text-xl font-medium text-ink">
            Ringkasan Cerita Pribadi
          </h2>
        </div>
        <span className="rounded-[6px] border border-burgundy bg-burgundy px-2.5 py-1 text-xs text-ivory">
          Siap dibawa
        </span>
      </div>

      <div data-memo-row>
        <p className="text-xs uppercase tracking-[0.12em] text-dim">Yang sedang dirasakan</p>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {PREVIEW_TAGS.map((tag) => (
            <span
              key={tag}
              className="rounded-[6px] border border-muted/60 bg-ivory px-3 py-1 text-xs text-ink"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <dl className="divide-y divide-muted/40 border-y border-muted/40 text-sm">
        {PREVIEW_ROWS.map((row) => (
          <div
            key={row.label}
            data-memo-row
            className="flex flex-col justify-between gap-1 py-3 sm:flex-row sm:items-baseline"
          >
            <dt className="text-dim">{row.label}</dt>
            <dd className="font-medium text-ink sm:text-right">{row.value}</dd>
          </div>
        ))}
      </dl>

      <div data-memo-row className="flex items-center justify-between gap-4 pt-1 text-xs text-dim">
        <span>Bisa disalin atau diunduh (.txt)</span>
        <Link href="/cerita" className="font-medium text-burgundy underline underline-offset-4 hover:text-ink">
          Buat milikmu →
        </Link>
      </div>
    </aside>
  );
}
