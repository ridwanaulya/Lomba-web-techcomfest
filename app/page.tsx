import Link from "next/link";
import Disclaimer from "@/components/Disclaimer";
import HeroIntro from "@/components/HeroIntro";
import KineticType from "@/components/KineticType";
import MemoPreview from "@/components/MemoPreview";
import Reveal from "@/components/Reveal";
import ScrollTextReveal from "@/components/ScrollTextReveal";

const TRUST = ["Tanpa login", "Data di perangkatmu", "Gratis"];
const QUESTIONS = [
  "Apa yang kamu rasakan saat ini",
  "Sudah berapa lama berlangsung",
  "Apa sumber tekanan utamanya",
  "Bagaimana dampaknya ke keseharian",
];
const HELP_TAGS = ["Teman Sebaya", "Konselor Kampus", "Puskesmas", "Healing119"];

export default function Home() {
  return (
    <div className="section-gap">
      {/* 1. Hero 2 kolom (terbuka) */}
      <section className="flex min-h-[calc(100vh-13rem)] items-center py-4 lg:py-8">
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

      {/* Scroll Text Reveal (sorot kata saat scroll) */}
      <ScrollTextReveal />

      {/* 2. Fitur Utama: Cerita Pertama (terbuka di atas Ivory, tanpa kotak) */}
      <Reveal>
        <section
          aria-labelledby="utama-heading"
          className="grid gap-10 border-t border-muted/40 pt-12 lg:grid-cols-12 lg:items-center lg:pt-16"
        >
          <div className="lg:col-span-7">
            <div className="mb-4 flex items-center gap-3">
              <p className="eyebrow !mb-0">01 · Fitur utama</p>
              <span aria-hidden className="h-px w-8 bg-muted/60" />
              <span className="text-xs text-dim">±2 menit</span>
            </div>
            <h2 id="utama-heading" className="font-serif text-4xl font-medium leading-tight sm:text-5xl lg:text-6xl">
              Cerita Pertama
            </h2>
            <p className="mt-5 max-w-xl text-base text-ink/80 sm:text-lg">
              Jawab empat pertanyaan singkat, lalu dapatkan memo ringkas tentang perasaan, pemicu,
              dan durasinya. Bawa memo itu saat menemui konselor supaya kamu tidak bingung memulai.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link href="/cerita" className="btn-primary">Mulai Cerita Pertama</Link>
              <span className="text-xs text-dim">Tersimpan lokal · Bisa disalin &amp; unduh .txt</span>
            </div>
          </div>

          <ol className="divide-y divide-muted/40 border-y border-muted/40 lg:col-span-5">
            {QUESTIONS.map((q, i) => (
              <li key={q} className="flex items-baseline gap-5 py-4 text-sm sm:text-base">
                <span className="font-serif text-xl text-burgundy">0{i + 1}</span>
                <span className="text-ink">{q}</span>
              </li>
            ))}
          </ol>
        </section>
      </Reveal>

      {/* 3. Teks serif 2 baris bergeser ikut scroll */}
      <KineticType />

      {/* 4. Bento Grid ringkas (3 kotak pendukung) */}
      <section aria-labelledby="fitur-lain">
        <p className="eyebrow">Ruang lainnya</p>
        <h2 id="fitur-lain" className="mb-8 font-serif text-3xl font-medium sm:text-4xl">
          Lanjutkan sesuai ritmemu
        </h2>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <Link
              href="/bantuan"
              className="card group flex h-full flex-col justify-between gap-6 transition-colors hover:border-burgundy"
            >
              <div>
                <p className="eyebrow">02 · Direktori rujukan</p>
                <h3 className="font-serif text-2xl font-medium text-ink group-hover:text-burgundy sm:text-3xl">
                  Peta Bantuan
                </h3>
                <p className="mt-2 max-w-md text-sm text-ink/80">
                  Temukan layanan yang cocok dengan kebutuhan dan biayamu, lengkap dengan panduan
                  membuat janji temu pertama kali.
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {HELP_TAGS.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-[6px] border border-muted/50 bg-ivory px-2.5 py-1 text-xs text-ink"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <span className="text-sm text-burgundy">Buka Peta Bantuan →</span>
            </Link>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-6">
            <Link
              href="/langkah-kecil"
              className="card group flex h-full flex-col justify-between gap-6 transition-colors hover:border-burgundy"
            >
              <div>
                <p className="eyebrow">03 · Rencana 3 hari</p>
                <h3 className="font-serif text-2xl font-medium text-ink group-hover:text-burgundy sm:text-3xl">
                  Langkah Kecil
                </h3>
                <p className="mt-2 max-w-md text-sm text-ink/80">
                  Susun checklist mikro sederhana untuk 3 hari ke depan dan tenangkan diri lewat
                  pengingat napas 1 menit.
                </p>
                <div className="mt-5 grid grid-cols-3 gap-2">
                  {["Hari 1", "Hari 2", "Hari 3"].map((d, i) => (
                    <span
                      key={d}
                      className={`rounded-[6px] border px-3 py-2 text-center text-xs ${
                        i === 0
                          ? "border-burgundy bg-burgundy text-ivory"
                          : "border-muted/50 bg-ivory text-ink"
                      }`}
                    >
                      {d}
                    </span>
                  ))}
                </div>
              </div>
              <span className="text-sm text-burgundy">Susun Langkah Kecil →</span>
            </Link>
          </Reveal>

          <Reveal delay={0.14} className="md:col-span-2 lg:col-span-12">
            <Link
              href="/dasbor"
              className="card group flex flex-col justify-between gap-6 transition-colors hover:border-burgundy sm:flex-row sm:items-center"
            >
              <div className="max-w-2xl">
                <div className="mb-3 flex items-center gap-3">
                  <p className="eyebrow !mb-0">04 · Agregat anonim</p>
                  <span className="rounded-[6px] border border-muted/60 bg-ivory px-2.5 py-0.5 text-xs text-dim">
                    n ≥ 5
                  </span>
                </div>
                <h3 className="font-serif text-2xl font-medium text-ink group-hover:text-burgundy sm:text-3xl">
                  Dashboard
                </h3>
                <p className="mt-2 text-sm text-ink/80">
                  Gambaran umum sumber tekanan mahasiswa secara anonim tanpa menampilkan data
                  individu.
                </p>
              </div>
              <span className="shrink-0 text-sm text-burgundy">Lihat Dashboard →</span>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 5. Banner penutup Healing119 */}
      <Reveal>
        <aside className="flex flex-col justify-between gap-6 rounded-[16px] border border-burgundy bg-burgundy p-6 text-ivory sm:flex-row sm:items-center sm:p-10">
          <div className="max-w-xl">
            <p className="mb-2 text-xs font-medium uppercase tracking-[0.12em] text-ivory/80">
              Layanan krisis · 24 jam · Gratis
            </p>
            <h2 className="font-serif text-2xl font-medium !text-ivory sm:text-3xl">
              Butuh bantuan segera?
            </h2>
            <p className="mt-2 text-sm text-ivory/90">
              Jika kamu merasa tidak aman atau ingin menyakiti diri, segera hubungi Healing119 dari
              Kementerian Kesehatan.
            </p>
          </div>
          <div className="flex shrink-0 flex-col gap-2.5 sm:flex-row">
            <a
              href="tel:119,8"
              className="inline-flex items-center justify-center rounded-[6px] border border-ivory bg-ivory px-5 py-3 text-sm font-normal text-burgundy transition-colors hover:bg-surface"
            >
              Hubungi 119 ext. 8
            </a>
            <a
              href="https://healing119.id"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-[6px] border border-ivory/70 px-5 py-3 text-sm font-normal text-ivory transition-colors hover:border-ink hover:bg-ink"
            >
              Buka healing119.id
            </a>
          </div>
        </aside>
      </Reveal>
    </div>
  );
}
