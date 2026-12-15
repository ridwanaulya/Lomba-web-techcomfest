import Link from "next/link";
import Disclaimer from "@/components/Disclaimer";
import HeroIntro from "@/components/HeroIntro";
import MemoPreview from "@/components/MemoPreview";
import Reveal from "@/components/Reveal";

const OTHERS = [
  { t: "Peta Bantuan", d: "Temukan layanan yang cocok: teman sebaya, konselor kampus, puskesmas, hingga layanan krisis.", href: "/bantuan" },
  { t: "Langkah Kecil", d: "Susun rencana ringan untuk 3 hari ke depan, satu langkah dalam satu waktu.", href: "/langkah-kecil" },
  { t: "Dasbor Kampus", d: "Lihat gambaran anonim tekanan yang dialami mahasiswa di kampus.", href: "/dasbor" },
];

const TRUST = ["Tanpa login", "Data di perangkatmu", "Gratis"];
const QUESTIONS = ["Apa yang kamu rasakan", "Sudah berapa lama", "Sumber tekanannya", "Dampak ke keseharian"];

export default function Home() {
  return (
    <div className="section-gap">
      <section className="flex min-h-[calc(100vh-11rem)] items-center py-10 lg:py-16">
        <HeroIntro className="grid w-full items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p data-hero className="eyebrow">Navigator bantuan untuk mahasiswa</p>
            <h1 data-hero className="font-serif text-5xl font-medium leading-[1.02] sm:text-6xl lg:text-7xl xl:text-[84px]">
              Saat semua terasa berat, langkah pertama adalah{" "}
              <span className="underline decoration-burgundy decoration-2 underline-offset-[10px]">bercerita.</span>
            </h1>
            <p data-hero className="mt-8 max-w-xl text-lg text-ink/80">
              Bingung harus mulai dari mana? Kami membantu menata perasaanmu, menemukan bantuan yang
              sesuai, dan menyusun langkah kecil yang bisa kamu lakukan hari ini — tanpa menilai.
            </p>
            <div data-hero className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/cerita" className="btn-primary">Mulai Cerita Pertama</Link>
              <Link href="/bantuan" className="btn-secondary">Peta Bantuan Kampus</Link>
            </div>
            <ul data-hero className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-dim">
              {TRUST.map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-burgundy" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div data-hero className="lg:col-span-5">
            <MemoPreview />
          </div>
        </HeroIntro>
      </section>

      <Reveal><Disclaimer /></Reveal>

      {/* Fitur utama: besar */}
      <Reveal>
        <section aria-labelledby="utama" className="card grid gap-10 p-8 sm:p-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="eyebrow">Fitur utama</p>
            <h2 id="utama" className="font-serif text-4xl font-medium leading-tight sm:text-5xl">
              Cerita Pertama
            </h2>
            <p className="mt-5 max-w-xl text-lg text-ink/80">
              Jawab empat pertanyaan singkat, lalu dapatkan memo ringkas tentang perasaan, pemicu, dan
              durasinya. Bawa memo itu saat menemui konselor supaya kamu tidak bingung harus memulai
              dari mana.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/cerita" className="btn-primary">Mulai Cerita Pertama</Link>
            </div>
          </div>
          <ol className="divide-y divide-muted/40 border-y border-muted/40 lg:col-span-5">
            {QUESTIONS.map((q, i) => (
              <li key={q} className="flex items-baseline gap-4 py-4">
                <span className="font-serif text-xl text-burgundy">0{i + 1}</span>
                <span className="text-ink">{q}</span>
              </li>
            ))}
          </ol>
        </section>
      </Reveal>

      {/* Fitur lain: daftar */}
      <section aria-labelledby="lainnya">
        <p className="eyebrow">Fitur lainnya</p>
        <h2 id="lainnya" className="sr-only">Fitur lainnya</h2>
        <ul className="divide-y divide-muted/40 border-y border-muted/40">
          {OTHERS.map((o, i) => (
            <li key={o.href}>
              <Reveal delay={i * 0.08}>
                <Link
                  href={o.href}
                  className="group grid items-center gap-2 py-6 sm:grid-cols-12 sm:gap-6"
                >
                  <span className="font-serif text-2xl font-medium text-ink group-hover:text-burgundy sm:col-span-4">{o.t}</span>
                  <span className="text-sm text-ink/80 sm:col-span-7">{o.d}</span>
                  <span aria-hidden className="text-burgundy sm:col-span-1 sm:text-right">→</span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
