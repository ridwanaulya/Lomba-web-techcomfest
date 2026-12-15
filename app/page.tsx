import Link from "next/link";
import Disclaimer from "@/components/Disclaimer";

const PILLARS = [
  { n: "01", t: "Cerita Pertama", d: "Rangkum keluh kesahmu menjadi memo singkat yang siap dibawa ke konselor.", href: "/cerita" },
  { n: "02", t: "Peta Bantuan", d: "Temukan rujukan yang tepat: teman sebaya, konselor kampus, puskesmas, hingga layanan krisis.", href: "/bantuan" },
  { n: "03", t: "Langkah Kecil", d: "Susun rencana ringan untuk 3 hari ke depan, satu langkah mikro dalam satu waktu.", href: "/langkah-kecil" },
];

export default function Home() {
  return (
    <div className="space-y-16">
      <section className="max-w-3xl">
        <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-muted">
          Navigator bantuan untuk mahasiswa
        </p>
        <h1 className="font-serif text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
          Saat semua terasa berat, langkah pertama adalah bercerita.
        </h1>
        <p className="mt-6 text-lg text-ink/80">
          Bingung harus mulai dari mana? Kami membantu menata perasaanmu, menemukan bantuan yang
          sesuai, dan menyusun langkah kecil yang bisa kamu lakukan hari ini — tanpa akun, tanpa
          menilai, dan datamu tetap di perangkatmu.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/cerita" className="btn-primary">Mulai Cerita Pertama</Link>
          <Link href="/bantuan" className="btn-secondary">Peta Bantuan Kampus</Link>
        </div>
        <div className="mt-8"><Disclaimer /></div>
      </section>

      <section aria-labelledby="pilar">
        <h2 id="pilar" className="mb-6 font-serif text-2xl font-bold">Tiga pilar Langkah Pertama</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {PILLARS.map((p) => (
            <Link key={p.href} href={p.href} className="card block hover:border-burgundy">
              <span className="font-serif text-3xl font-bold text-burgundy">{p.n}</span>
              <h3 className="mt-3 text-xl font-bold">{p.t}</h3>
              <p className="mt-2 text-sm text-ink/80">{p.d}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="card">
        <h2 className="font-serif text-xl font-bold">Yang perlu kamu tahu</h2>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-ink/80">
          <li>Bukan alat diagnosis medis dan bukan pengganti psikolog.</li>
          <li>Bukan chatbot curhat bebas — alurnya terstruktur dan ringan.</li>
          <li>Tanpa login dan tanpa database; data tersimpan lokal di browser.</li>
        </ul>
      </section>
    </div>
  );
}
