"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import Disclaimer from "@/components/Disclaimer";
import CrisisBanner from "@/components/CrisisBanner";

type Cat = "Teman Sebaya" | "Konselor Kampus" | "Puskesmas/Klinik" | "Layanan Krisis";
type Cost = "Gratis / Ditanggung Kampus" | "Terjangkau (< Rp 50rb)" | "Layanan Publik";

interface Service {
  name: string;
  cat: Cat;
  cost: Cost;
  costLabel: string;
  desc: string;
  tags: string[];
  contact: string;
  flow: string;
  href?: string;
}

const SERVICES: Service[] = [
  {
    name: "Unit Konseling Mahasiswa",
    cat: "Konselor Kampus",
    cost: "Gratis / Ditanggung Kampus",
    costLabel: "Gratis",
    desc: "Layanan konseling profesional di kampus untuk masalah akademik, relasi, dan emosi.",
    tags: ["Kerahasiaan Terjamin", "Tatap muka / daring"],
    contact: "Cek situs/akun resmi kampus atau datang ke gedung layanan kemahasiswaan.",
    flow: "Daftar via formulir/WhatsApp → pilih jadwal → sesi pertama (±45–60 menit).",
  },
  {
    name: "Peer Counselor / Konselor Sebaya",
    cat: "Teman Sebaya",
    cost: "Gratis / Ditanggung Kampus",
    costLabel: "Gratis",
    desc: "Mahasiswa terlatih yang siap mendengarkan tanpa menghakimi dan mengarahkan ke bantuan lanjutan.",
    tags: ["Ramah Mahasiswa", "Suasana santai"],
    contact: "Tanyakan ke BEM, himpunan psikologi, atau unit kemahasiswaan.",
    flow: "Hubungi kontak peer counselor → sepakati waktu → ngobrol santai.",
  },
  {
    name: "Puskesmas Terdekat",
    cat: "Puskesmas/Klinik",
    cost: "Terjangkau (< Rp 50rb)",
    costLabel: "BPJS / Terjangkau",
    desc: "Layanan kesehatan primer, termasuk poli kesehatan jiwa di banyak puskesmas.",
    tags: ["Poli Jiwa", "Menerima BPJS"],
    contact: "Datang langsung atau daftar lewat aplikasi Mobile JKN.",
    flow: "Bawa KTP/KTM & kartu BPJS → daftar poli umum/jiwa → pemeriksaan awal.",
  },
  {
    name: "Klinik Pratama / Layanan Psikologi Kampus",
    cat: "Puskesmas/Klinik",
    cost: "Terjangkau (< Rp 50rb)",
    costLabel: "Terjangkau",
    desc: "Klinik dengan tarif ramah mahasiswa untuk konsultasi awal.",
    tags: ["Tarif mahasiswa"],
    contact: "Tanyakan tarif sebelum datang.",
    flow: "Telepon/daftar daring → konsultasi awal → rujukan bila perlu.",
  },
  {
    name: "Healing119 / Kemenkes",
    cat: "Layanan Krisis",
    cost: "Layanan Publik",
    costLabel: "Gratis · 24 Jam",
    desc: "Layanan krisis kesehatan jiwa dari Kementerian Kesehatan, tersedia 24 jam.",
    tags: ["Layanan Krisis 24 Jam", "Gratis"],
    contact: "Telepon 119 ext. 8 atau kunjungi healing119.id.",
    flow: "Telepon 119 → tekan ext. 8 → ceritakan kondisimu kepada petugas.",
    href: "tel:119,8",
  },
];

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
    <div className="space-y-8">
      <header className="max-w-3xl">
        <h1 className="font-serif text-3xl font-bold sm:text-4xl">Peta Bantuan</h1>
        <p className="mt-2 text-ink/80">Temukan rujukan yang sesuai dengan kebutuhan dan kemampuanmu.</p>
      </header>
      <Disclaimer />

      <section aria-label="Filter" className="space-y-4">
        <div>
          <p className="mb-2 text-sm font-semibold text-muted">Kategori</p>
          <div className="flex flex-wrap gap-2">{CATS.map((c) => <Pill key={c} v={c} cur={cat} set={setCat} />)}</div>
        </div>
        <div>
          <p className="mb-2 text-sm font-semibold text-muted">Biaya</p>
          <div className="flex flex-wrap gap-2">{COSTS.map((c) => <Pill key={c} v={c} cur={cost} set={setCost} />)}</div>
        </div>
      </section>

      {cat === "Layanan Krisis" && <CrisisBanner />}

      <section className="grid gap-4 md:grid-cols-2">
        {list.length === 0 && <p className="text-muted">Tidak ada layanan yang cocok dengan filter ini.</p>}
        {list.map((s) => (
          <article key={s.name} className="card flex flex-col gap-3">
            <div className="flex items-start justify-between gap-3">
              <h2 className="font-serif text-xl font-bold">{s.name}</h2>
              <span className="shrink-0 rounded-lg bg-burgundy px-2.5 py-1 text-xs font-semibold text-ivory">{s.costLabel}</span>
            </div>
            <p className="text-xs font-semibold uppercase tracking-wide text-muted">{s.cat}</p>
            <p className="text-sm">{s.desc}</p>
            <div className="flex flex-wrap gap-2">
              {s.tags.map((t) => (
                <span key={t} className="rounded-lg border border-muted bg-ivory px-2 py-0.5 text-xs">{t}</span>
              ))}
            </div>
            <dl className="space-y-1 border-t border-muted pt-3 text-sm">
              <div><dt className="inline font-semibold">Kontak: </dt><dd className="inline">{s.contact}</dd></div>
              <div><dt className="inline font-semibold">Alur janji temu: </dt><dd className="inline">{s.flow}</dd></div>
            </dl>
            {s.href && <a href={s.href} className="btn-primary mt-auto">Hubungi 119 ext. 8</a>}
          </article>
        ))}
      </section>

      <section className="card">
        <h2 className="font-serif text-2xl font-bold">Bagaimana cara membuat janji temu pertama kali</h2>
        <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm">
          {GUIDE.map((g) => <li key={g}>{g}</li>)}
        </ol>
        <Link href="/cerita" className="btn-primary mt-5">Siapkan Ringkasan Ceritaku</Link>
      </section>
      <p className="text-xs text-muted">Informasi layanan bersifat contoh umum; pastikan kontak resmi di kampus/wilayahmu.</p>
    </div>
  );
}
