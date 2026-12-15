"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import Disclaimer from "@/components/Disclaimer";
import CrisisBanner from "@/components/CrisisBanner";
import Reveal from "@/components/Reveal";
import { SERVICES } from "@/lib/data";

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

export default function BantuanPage() {
  const [cat, setCat] = useState<string>("Semua");
  const [cost, setCost] = useState<string>("Semua");

  const list = useMemo(
    () => SERVICES.filter((s) => (cat === "Semua" || s.cat === cat) && (cost === "Semua" || s.cost === cost)),
    [cat, cost]
  );

  const Pill = ({ v, cur, set }: { v: string; cur: string; set: (x: string) => void }) => (
    <button type="button" aria-pressed={cur === v} onClick={() => set(v)} className={`chip ${cur === v ? "chip-active" : ""}`}>
      {v}
    </button>
  );

  return (
    <div className="section-gap">
      <Reveal><header className="max-w-3xl">
        <p className="eyebrow">Direktori rujukan</p>
        <h1 className="font-serif text-3xl font-medium sm:text-4xl">Peta Bantuan</h1>
        <p className="mt-2 text-ink/80">Temukan rujukan yang sesuai dengan kebutuhan dan kemampuanmu.</p>
      </header></Reveal>
      <Reveal delay={0.1}><Disclaimer /></Reveal>

      <section aria-label="Filter" className="space-y-4">
        <div>
          <p className="mb-2 text-sm font-medium text-dim">Kategori</p>
          <div className="flex flex-wrap gap-2">{CATS.map((c) => <Pill key={c} v={c} cur={cat} set={setCat} />)}</div>
        </div>
        <div>
          <p className="mb-2 text-sm font-medium text-dim">Biaya</p>
          <div className="flex flex-wrap gap-2">{COSTS.map((c) => <Pill key={c} v={c} cur={cost} set={setCost} />)}</div>
        </div>
      </section>

      {cat === "Layanan Krisis" && <CrisisBanner />}

      <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {list.length === 0 && <p className="text-dim">Tidak ada layanan yang cocok dengan filter ini.</p>}
        {list.map((s) => (
          <Reveal key={s.name} className="h-full"><article className="card flex h-full flex-col gap-3">
            <div className="flex items-start justify-between gap-3">
              <h2 className="font-serif text-xl font-medium">{s.name}</h2>
              <span className="shrink-0 rounded-[6px] bg-burgundy px-2.5 py-1 text-xs font-medium text-ivory">{s.costLabel}</span>
            </div>
            <p className="text-xs font-medium uppercase tracking-wide text-dim">{s.cat}</p>
            <p className="text-sm">{s.desc}</p>
            <div className="flex flex-wrap gap-2">
              {s.tags.map((t) => (
                <span key={t} className="rounded-[6px] border border-muted bg-ivory px-2 py-0.5 text-xs">{t}</span>
              ))}
            </div>
            <dl className="space-y-1 border-t border-muted pt-3 text-sm">
              <div><dt className="inline font-medium">Kontak: </dt><dd className="inline">{s.contact}</dd></div>
              <div><dt className="inline font-medium">Alur janji temu: </dt><dd className="inline">{s.flow}</dd></div>
            </dl>
            {s.href && <a href={s.href} className="btn-primary mt-auto">Hubungi 119 ext. 8</a>}
          </article></Reveal>
        ))}
      </section>

      <Reveal><section className="card">
        <p className="eyebrow">Panduan praktis</p>
        <h2 className="font-serif text-2xl font-medium">Bagaimana cara membuat janji temu pertama kali</h2>
        <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm">
          {GUIDE.map((g) => <li key={g}>{g}</li>)}
        </ol>
        <Link href="/cerita" className="btn-primary mt-5">Siapkan Ringkasan Ceritaku</Link>
      </section></Reveal>
    </div>
  );
}
