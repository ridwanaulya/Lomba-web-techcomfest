import Disclaimer from "@/components/Disclaimer";
import Reveal from "@/components/Reveal";
import { AnimatedBars, AnimatedMeter } from "@/components/DashboardCharts";
import { INFORMAL_HELP_PCT, MIN_N, PRESSURE_DATA } from "@/lib/dashboardData";

export default function DasborPage() {
  const visible = PRESSURE_DATA.filter((d) => d.n >= MIN_N);
  const totalRespondents = visible.reduce((sum, d) => sum + d.n, 0);
  const topFactor = visible.reduce((max, d) => (d.pct > max.pct ? d : max), visible[0]);

  return (
    <div className="section-gap">
      <Reveal>
        <header className="max-w-3xl">
          <p className="eyebrow">Data agregat anonim</p>
          <h1 className="font-serif text-4xl font-medium sm:text-5xl">Dashboard</h1>
          <p className="mt-3 text-ink/80">
            Gambaran agregat tekanan yang dialami mahasiswa. Tidak ada data individu yang ditampilkan.
          </p>
        </header>
      </Reveal>

      <Reveal delay={0.08}><Disclaimer /></Reveal>

      {/* Bento Grid Dasbor */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-12">
        {/* Tile 1: Grafik batang utama (8 kolom, 2 baris) */}
        <Reveal className="md:col-span-2 lg:col-span-8 lg:row-span-2">
          <section className="card flex h-full flex-col justify-between" aria-labelledby="bar">
            <div>
              <p className="eyebrow">Grafik batang</p>
              <h2 id="bar" className="font-serif text-2xl font-medium sm:text-3xl">
                Sumber Tekanan Utama Mahasiswa
              </h2>
            </div>
            <AnimatedBars data={visible} />
            <ul className="mt-4 grid grid-cols-2 gap-3 border-t border-muted/40 pt-4 text-xs sm:grid-cols-4">
              {visible.map((d) => (
                <li key={d.label} className="flex items-center gap-2 text-dim">
                  <span
                    aria-hidden
                    className="h-2.5 w-2.5 shrink-0 rounded-[2px]"
                    style={{ backgroundColor: d.color }}
                  />
                  <span>{d.label}: <strong className="text-ink">n = {d.n}</strong></span>
                </li>
              ))}
            </ul>
          </section>
        </Reveal>

        {/* Tile 2: Statistik 82% (4 kolom, baris 1) */}
        <Reveal delay={0.12} className="md:col-span-2 lg:col-span-4">
          <section className="card flex h-full flex-col justify-center">
            <p className="eyebrow">Bantuan pertama</p>
            <p className="font-serif text-6xl font-medium text-burgundy sm:text-7xl">
              {INFORMAL_HELP_PCT}%
            </p>
            <p className="mt-3 text-sm text-ink/85">
              Mahasiswa mencari bantuan informal pertama kali (teman, keluarga, atau rekan sebaya).
            </p>
            <AnimatedMeter value={INFORMAL_HELP_PCT} />
          </section>
        </Reveal>

        {/* Tile 3: Total responden (2 kolom, baris 2) */}
        <Reveal delay={0.16} className="lg:col-span-2">
          <section className="card flex h-full flex-col justify-between">
            <p className="eyebrow">Responden</p>
            <div>
              <p className="font-serif text-4xl font-medium text-burgundy">{totalRespondents}</p>
              <p className="mt-1 text-xs text-dim">Total sampel agregat</p>
            </div>
          </section>
        </Reveal>

        {/* Tile 4: Ambang privasi (2 kolom, baris 2) */}
        <Reveal delay={0.2} className="lg:col-span-2">
          <section className="card flex h-full flex-col justify-between">
            <p className="eyebrow">Ambang batas</p>
            <div>
              <p className="font-serif text-4xl font-medium text-ink">n ≥ {MIN_N}</p>
              <p className="mt-1 text-xs text-dim">Minimum per kategori</p>
            </div>
          </section>
        </Reveal>

        {/* Tile 5: Pemicu tertinggi (4 kolom, baris 3, aksen solid burgundy) */}
        {topFactor && (
          <Reveal delay={0.22} className="md:col-span-2 lg:col-span-4">
            <section className="flex h-full flex-col justify-between rounded-[16px] border border-burgundy bg-burgundy p-6 text-ivory sm:p-8">
              <p className="mb-3 text-xs font-medium uppercase tracking-[0.12em] text-ivory/80">
                Sumber tekanan tertinggi
              </p>
              <div>
                <p className="font-serif text-5xl font-medium !text-ivory">{topFactor.pct}%</p>
                <p className="mt-1 font-serif text-2xl font-medium !text-ivory">{topFactor.label}</p>
                <p className="mt-2 text-xs text-ivory/85">
                  Tercatat pada {topFactor.n} dari {totalRespondents} responden agregat.
                </p>
              </div>
            </section>
          </Reveal>
        )}

        {/* Tile 6: Aturan privasi (8 kolom, baris 3) */}
        <Reveal delay={0.26} className="md:col-span-2 lg:col-span-8">
          <section className="card flex h-full flex-col justify-between gap-4">
            <div>
              <p className="eyebrow">Privasi &amp; etika data</p>
              <h2 className="font-serif text-2xl font-medium">Aturan privasi</h2>
              <p className="mt-2 text-sm text-ink/85">
                Data agregat hanya ditampilkan jika responden n &gt;= {MIN_N} untuk menjaga
                kerahasiaan identitas.
              </p>
            </div>
            <ul className="grid gap-3 border-t border-muted/40 pt-4 text-xs text-dim sm:grid-cols-3">
              <li className="rounded-[6px] border border-muted/40 bg-ivory px-3 py-2 text-ink">
                Tanpa nama, NIM, atau fakultas
              </li>
              <li className="rounded-[6px] border border-muted/40 bg-ivory px-3 py-2 text-ink">
                Hanya angka agregat kategori
              </li>
              <li className="rounded-[6px] border border-muted/40 bg-ivory px-3 py-2 text-ink">
                Kategori &lt; {MIN_N} otomatis disembunyikan
              </li>
            </ul>
          </section>
        </Reveal>
      </div>
    </div>
  );
}
