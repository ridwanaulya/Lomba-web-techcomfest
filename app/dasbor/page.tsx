import Disclaimer from "@/components/Disclaimer";

const MIN_N = 5;
// Data ilustrasi agregat anonim (demo). Respondents = jumlah responden per kategori.
const DATA = [
  { label: "Akademik", pct: 42, n: 168, color: "#6E1F2F" },
  { label: "Finansial", pct: 23, n: 92, color: "#1B1416" },
  { label: "Sosial", pct: 18, n: 72, color: "#9A8F89" },
  { label: "Lainnya", pct: 17, n: 68, color: "#9A8F89" },
];

export default function DasborPage() {
  const visible = DATA.filter((d) => d.n >= MIN_N);
  return (
    <div className="space-y-8">
      <header className="max-w-3xl">
        <h1 className="font-serif text-3xl font-bold sm:text-4xl">Dasbor Kampus Anonim</h1>
        <p className="mt-2 text-ink/80">Gambaran agregat tekanan yang dialami mahasiswa. Tidak ada data individu.</p>
      </header>
      <Disclaimer />

      <div className="grid gap-4 lg:grid-cols-3">
        <section className="card lg:col-span-2" aria-labelledby="bar">
          <h2 id="bar" className="font-serif text-xl font-bold">Sumber Tekanan Utama Mahasiswa</h2>
          <svg viewBox="0 0 400 220" role="img" aria-label="Grafik batang sumber tekanan" className="mt-4 w-full">
            <line x1="40" y1="180" x2="390" y2="180" stroke="#9A8F89" strokeWidth="1" />
            {visible.map((d, i) => {
              const h = (d.pct / 50) * 150;
              const x = 60 + i * 85;
              return (
                <g key={d.label}>
                  <rect x={x} y={180 - h} width="55" height={h} fill={d.color} rx="4" />
                  <text x={x + 27.5} y={172 - h} textAnchor="middle" fontSize="13" fontWeight="700" fill="#1B1416">{d.pct}%</text>
                  <text x={x + 27.5} y="200" textAnchor="middle" fontSize="12" fill="#1B1416">{d.label}</text>
                </g>
              );
            })}
          </svg>
          <ul className="mt-2 grid grid-cols-2 gap-1 text-xs text-muted sm:grid-cols-4">
            {visible.map((d) => <li key={d.label}>{d.label}: n = {d.n}</li>)}
          </ul>
        </section>

        <section className="card flex flex-col justify-center">
          <p className="font-serif text-6xl font-bold text-burgundy">82%</p>
          <p className="mt-3 text-sm">Mahasiswa mencari bantuan informal pertama kali (teman, keluarga, rekan sebaya).</p>
          <div className="mt-4 h-3 w-full rounded-full border border-muted bg-ivory" aria-hidden>
            <div className="h-full rounded-full bg-burgundy" style={{ width: "82%" }} />
          </div>
        </section>
      </div>

      <section className="card">
        <h2 className="font-serif text-lg font-bold">Aturan privasi</h2>
        <p className="mt-2 text-sm">
          Data agregat hanya ditampilkan jika responden n &gt;= {MIN_N} untuk menjaga kerahasiaan identitas.
        </p>
        <p className="mt-2 text-xs text-muted">Angka pada halaman ini adalah data ilustrasi untuk demonstrasi prototipe.</p>
      </section>
    </div>
  );
}
