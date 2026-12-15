import Disclaimer from "@/components/Disclaimer";
import Reveal from "@/components/Reveal";
import { AnimatedBars, AnimatedMeter } from "@/components/DashboardCharts";
import { INFORMAL_HELP_PCT, MIN_N, PRESSURE_DATA } from "@/lib/dashboardData";


export default function DasborPage() {
  const visible = PRESSURE_DATA.filter((d) => d.n >= MIN_N);
  return (
    <div className="section-gap">
      <Reveal>
        <header className="max-w-3xl">
          <p className="eyebrow">Data agregat anonim</p>
          <h1 className="font-serif text-3xl font-medium sm:text-4xl">Dasbor Kampus Anonim</h1>
          <p className="mt-2 text-ink/80">Gambaran agregat tekanan yang dialami mahasiswa. Tidak ada data individu.</p>
        </header>
      </Reveal>
      <Reveal delay={0.1}><Disclaimer /></Reveal>

      <div className="grid gap-6 lg:grid-cols-3">
        <Reveal className="lg:col-span-2">
          <section className="card h-full" aria-labelledby="bar">
            <p className="eyebrow">Grafik batang</p>
            <h2 id="bar" className="font-serif text-xl font-medium">Sumber Tekanan Utama Mahasiswa</h2>
            <AnimatedBars data={visible} />
            <ul className="mt-2 grid grid-cols-2 gap-1 text-xs text-dim sm:grid-cols-4">
              {visible.map((d) => <li key={d.label}>{d.label}: n = {d.n}</li>)}
            </ul>
          </section>
        </Reveal>

        <Reveal delay={0.15} className="h-full">
          <section className="card flex h-full flex-col justify-center">
            <p className="eyebrow">Statistik</p>
            <p className="font-serif text-7xl font-medium text-burgundy">{INFORMAL_HELP_PCT}%</p>
            <p className="mt-3 text-sm">Mahasiswa mencari bantuan informal pertama kali (teman, keluarga, rekan sebaya).</p>
            <AnimatedMeter value={INFORMAL_HELP_PCT} />
          </section>
        </Reveal>
      </div>

      <Reveal>
        <section className="card">
          <p className="eyebrow">Privasi</p>
          <h2 className="font-serif text-lg font-medium">Aturan privasi</h2>
          <p className="mt-2 text-sm">
            Data agregat hanya ditampilkan jika responden n &gt;= {MIN_N} untuk menjaga kerahasiaan identitas.
          </p>
        </section>
      </Reveal>
    </div>
  );
}
