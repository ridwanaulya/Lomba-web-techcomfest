"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import Disclaimer from "@/components/Disclaimer";
import CrisisBanner from "@/components/CrisisBanner";
import Reveal from "@/components/Reveal";
import { SERVICES, type Service } from "@/lib/data";

const CATS = ["Semua", "Teman Sebaya", "Konselor Kampus", "Puskesmas/Klinik", "Layanan Krisis"] as const;
const COSTS = ["Semua", "Gratis / Ditanggung Kampus", "Terjangkau (< Rp 50rb)", "Layanan Publik"] as const;

const GUIDE = [
  "Tentukan tujuanmu: ingin didengar, butuh strategi belajar, atau perlu pemeriksaan.",
  "Siapkan Ringkasan Cerita dari halaman Cerita Pertama agar tidak bingung memulai.",
  "Cari kontak resmi (situs kampus, poster, atau tanya BEM) lalu kirim pesan singkat: “Halo, saya ingin membuat janji konseling pertama.”",
  "Pilih jadwal yang paling nyaman dan tanyakan apakah sesi daring tersedia.",
  "Datang 10 menit lebih awal, bawa KTM, dan ingat: kamu boleh berhenti kapan saja.",
  "Setelah sesi, catat satu langkah kecil di halaman Langkah Kecil.",
];

/** Menentukan span Bento Grid agar selalu rapi dan tanpa celah kosong di setiap kombinasi filter. */
function getBentoSpan(service: Service, regularIndex: number, regularCount: number) {
  if (service.cat === "Layanan Krisis") return "md:col-span-2 lg:col-span-12";
  if (regularCount === 1) return "md:col-span-2 lg:col-span-12";
  if (regularCount === 2) return "lg:col-span-6";
  if (regularCount === 3) return "lg:col-span-4";
  // Default 4 layanan non-krisis: pola 7-5 lalu 5-7
  const pattern = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7"];
  return pattern[regularIndex % 4];
}

export default function BantuanPage() {
  const [cat, setCat] = useState<string>("Semua");
  const [cost, setCost] = useState<string>("Semua");

  const list = useMemo(
    () => SERVICES.filter((s) => (cat === "Semua" || s.cat === cat) && (cost === "Semua" || s.cost === cost)),
    [cat, cost]
  );

  const regularCount = useMemo(
    () => list.filter((s) => s.cat !== "Layanan Krisis").length,
    [list]
  );

  const Pill = ({ v, cur, set }: { v: string; cur: string; set: (x: string) => void }) => (
    <button type="button" aria-pressed={cur === v} onClick={() => set(v)} className={`chip ${cur === v ? "chip-active" : ""}`}>
      {v}
    </button>
  );

  let regularIdx = 0;

  return (
    <div className="section-gap">
      <Reveal>
        <header className="max-w-3xl">
          <p className="eyebrow">Direktori rujukan</p>
          <h1 className="font-serif text-4xl font-medium sm:text-5xl">Peta Bantuan</h1>
          <p className="mt-3 text-ink/80">Temukan rujukan yang sesuai dengan kebutuhan dan kemampuanmu.</p>
        </header>
      </Reveal>

      <Reveal delay={0.08}><Disclaimer /></Reveal>

      {/* Filter Bento Bar */}
      <Reveal delay={0.12}>
        <section aria-label="Filter layanan" className="card grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow !mb-3">Kategori</p>
            <div className="flex flex-wrap gap-2">
              {CATS.map((c) => <Pill key={c} v={c} cur={cat} set={setCat} />)}
            </div>
          </div>
          <div className="border-t border-muted/40 pt-5 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
            <p className="eyebrow !mb-3">Biaya</p>
            <div className="flex flex-wrap gap-2">
              {COSTS.map((c) => <Pill key={c} v={c} cur={cost} set={setCost} />)}
            </div>
          </div>
        </section>
      </Reveal>

      {cat === "Layanan Krisis" && <CrisisBanner />}

      {/* Direktori Bento Grid */}
      <section aria-label="Daftar layanan" className="grid gap-6 md:grid-cols-2 lg:grid-cols-12">
        {list.length === 0 && (
          <div className="card md:col-span-2 lg:col-span-12">
            <p className="text-dim">Tidak ada layanan yang cocok dengan filter ini.</p>
          </div>
        )}
        {list.map((s) => {
          const isCrisis = s.cat === "Layanan Krisis";
          const span = getBentoSpan(s, regularIdx, regularCount);
          if (!isCrisis) regularIdx += 1;

          if (isCrisis) {
            return (
              <Reveal key={s.name} className={span}>
                <article className="flex h-full flex-col justify-between gap-6 rounded-[16px] border border-burgundy bg-burgundy p-6 text-ivory sm:p-8 lg:flex-row lg:items-center">
                  <div className="max-w-2xl space-y-3">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="rounded-[6px] border border-ivory bg-ivory px-2.5 py-1 text-xs font-medium text-burgundy">
                        {s.costLabel}
                      </span>
                      <span className="text-xs font-medium uppercase tracking-[0.12em] text-ivory/80">
                        {s.cat}
                      </span>
                    </div>
                    <h2 className="font-serif text-2xl font-medium !text-ivory sm:text-3xl">{s.name}</h2>
                    <p className="text-sm text-ivory/90">{s.desc}</p>
                    <dl className="grid gap-2 border-t border-ivory/30 pt-3 text-sm sm:grid-cols-2">
                      <div><dt className="inline font-medium">Kontak: </dt><dd className="inline text-ivory/90">{s.contact}</dd></div>
                      <div><dt className="inline font-medium">Alur: </dt><dd className="inline text-ivory/90">{s.flow}</dd></div>
                    </dl>
                  </div>
                  <div className="flex shrink-0 flex-col gap-2.5">
                    {s.href && (
                      <a
                        href={s.href}
                        className="inline-flex items-center justify-center rounded-[6px] border border-ivory bg-ivory px-5 py-3 text-sm font-normal text-burgundy hover:bg-surface"
                      >
                        Hubungi 119 ext. 8
                      </a>
                    )}
                    <a
                      href="https://healing119.id"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center rounded-[6px] border border-ivory/70 px-5 py-2.5 text-sm font-normal text-ivory hover:border-ink hover:bg-ink"
                    >
                      Buka healing119.id
                    </a>
                  </div>
                </article>
              </Reveal>
            );
          }

          return (
            <Reveal key={s.name} className={span}>
              <article className="card flex h-full flex-col justify-between gap-4">
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="eyebrow !mb-1">{s.cat}</p>
                      <h2 className="font-serif text-2xl font-medium">{s.name}</h2>
                    </div>
                    <span className="shrink-0 rounded-[6px] bg-burgundy px-2.5 py-1 text-xs font-normal text-ivory">
                      {s.costLabel}
                    </span>
                  </div>
                  <p className="text-sm text-ink/85">{s.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {s.tags.map((t) => (
                      <span key={t} className="rounded-[6px] border border-muted/60 bg-ivory px-2.5 py-0.5 text-xs text-ink">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <dl className="space-y-1.5 border-t border-muted/40 pt-4 text-sm">
                  <div><dt className="inline font-medium">Kontak: </dt><dd className="inline text-ink/85">{s.contact}</dd></div>
                  <div><dt className="inline font-medium">Alur janji temu: </dt><dd className="inline text-ink/85">{s.flow}</dd></div>
                </dl>
              </article>
            </Reveal>
          );
        })}
      </section>

      {/* Panduan 6 langkah (Bento 3x2) */}
      <Reveal>
        <section className="card space-y-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow">Panduan praktis</p>
              <h2 className="font-serif text-2xl font-medium sm:text-3xl">
                Bagaimana cara membuat janji temu pertama kali
              </h2>
            </div>
            <Link href="/cerita" className="btn-primary shrink-0">Siapkan Ringkasan Ceritaku</Link>
          </div>
          <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {GUIDE.map((g, i) => (
              <li
                key={g}
                className="flex flex-col gap-2 rounded-[12px] border border-muted/40 bg-ivory p-4 text-sm"
              >
                <span className="font-serif text-2xl font-medium text-burgundy">0{i + 1}</span>
                <p className="text-ink/85">{g}</p>
              </li>
            ))}
          </ol>
        </section>
      </Reveal>
    </div>
  );
}
