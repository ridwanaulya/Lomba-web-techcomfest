"use client";
import { useEffect, useRef, useState } from "react";
import Disclaimer from "@/components/Disclaimer";
import Reveal from "@/components/Reveal";
import { useLocalStorage } from "@/lib/useLocalStorage";

interface Task { id: number; text: string; done: boolean }
type Plan = Record<string, Task[]>;

const DAYS = ["Hari 1", "Hari 2", "Hari 3"];
const SUGGEST = [
  "Istirahat layar 15 menit",
  "Bicara ke 1 teman terpercaya",
  "Hubungi admin konseling kampus",
  "Jalan kaki 10 menit",
  "Tidur sebelum jam 12 malam",
  "Minum air & makan teratur",
];
const DEFAULT: Plan = {
  "Hari 1": [{ id: 1, text: "Istirahat layar 15 menit", done: false }],
  "Hari 2": [{ id: 2, text: "Bicara ke 1 teman terpercaya", done: false }],
  "Hari 3": [{ id: 3, text: "Hubungi admin konseling kampus", done: false }],
};

function Breathing() {
  const [running, setRunning] = useState(false);
  const [sec, setSec] = useState(60);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!running) return;
    timer.current = setInterval(() => setSec((s) => s - 1), 1000);
    return () => { if (timer.current) clearInterval(timer.current); };
  }, [running]);

  useEffect(() => {
    if (sec <= 0) { setRunning(false); setSec(60); }
  }, [sec]);

  const elapsed = 60 - sec;
  const phase = ["Tarik napas lewat hidung (4 hitungan)", "Tahan sebentar (2 hitungan)", "Hembuskan perlahan lewat mulut (6 hitungan)"];
  const idx = elapsed % 12 < 4 ? 0 : elapsed % 12 < 6 ? 1 : 2;

  return (
    <section className="card" aria-label="Pengingat 1 Menit">
      <h2 className="font-serif text-xl font-medium">Pengingat 1 Menit</h2>
      <p className="mt-1 text-sm text-ink/80">Panduan napas sederhana. Fokus pada napasmu saja.</p>
      <p className="mt-4 min-h-[3rem] rounded-[6px] border border-muted bg-ivory p-3 text-sm" aria-live="polite">
        {running ? `${phase[idx]} — sisa ${sec} detik` : "Tekan mulai saat kamu siap. Duduk nyaman, bahu rileks."}
      </p>
      <div className="mt-3 flex gap-3">
        <button type="button" className="btn-primary" onClick={() => { setSec(60); setRunning((r) => !r); }}>
          {running ? "Berhenti" : "Mulai 1 Menit"}
        </button>
      </div>
      <p className="mt-4 text-sm"><span className="font-medium">Refleksi: </span>Satu hal kecil apa yang bisa kamu syukuri atau selesaikan hari ini?</p>
    </section>
  );
}

export default function LangkahKecilPage() {
  const [plan, setPlan, ready] = useLocalStorage<Plan>("lp_langkah", DEFAULT);
  const [inputs, setInputs] = useState<Record<string, string>>({});

  const all = DAYS.flatMap((d) => plan[d] ?? []);
  const doneCount = all.filter((t) => t.done).length;

  const add = (day: string, text: string) => {
    const t = text.trim();
    if (!t) return;
    setPlan((p) => ({ ...p, [day]: [...(p[day] ?? []), { id: Date.now() + Math.random(), text: t, done: false }] }));
    setInputs((i) => ({ ...i, [day]: "" }));
  };
  const toggle = (day: string, id: number) =>
    setPlan((p) => ({ ...p, [day]: (p[day] ?? []).map((t) => (t.id === id ? { ...t, done: !t.done } : t)) }));
  const remove = (day: string, id: number) =>
    setPlan((p) => ({ ...p, [day]: (p[day] ?? []).filter((t) => t.id !== id) }));

  if (!ready) return <p className="text-dim">Memuat…</p>;

  return (
    <div className="section-gap">
      <Reveal><header className="max-w-3xl">
        <p className="eyebrow">Rencana 3 hari</p>
        <h1 className="font-serif text-3xl font-medium sm:text-4xl">Langkah Kecil</h1>
        <p className="mt-2 text-ink/80">
          Susun rencana mikro untuk 3 hari ke depan. Kecil saja sudah cukup. Tersimpan otomatis di perangkatmu.
        </p>
        <p className="mt-2 text-sm font-medium text-burgundy">Progres: {doneCount} dari {all.length} langkah selesai</p>
      </header></Reveal>
      <Reveal delay={0.1}><Disclaimer /></Reveal>

      <div className="grid gap-6 md:grid-cols-3">
        {DAYS.map((day) => (
          <Reveal key={day} delay={DAYS.indexOf(day) * 0.1} className="h-full"><section className="card flex h-full flex-col">
            <h2 className="font-serif text-xl font-medium">{day}</h2>
            <ul className="mt-3 space-y-2">
              {(plan[day] ?? []).map((t) => (
                <li key={t.id} className="flex items-start gap-2 rounded-[6px] border border-muted bg-ivory p-2 text-sm">
                  <input
                    id={`t-${t.id}`}
                    type="checkbox"
                    checked={t.done}
                    onChange={() => toggle(day, t.id)}
                    className="mt-1 h-4 w-4 accent-burgundy"
                  />
                  <label htmlFor={`t-${t.id}`} className={`flex-1 ${t.done ? "text-dim line-through" : ""}`}>{t.text}</label>
                  <button type="button" aria-label={`Hapus ${t.text}`} onClick={() => remove(day, t.id)} className="text-dim hover:text-burgundy">✕</button>
                </li>
              ))}
              {(plan[day] ?? []).length === 0 && <li className="text-sm text-dim">Belum ada langkah.</li>}
            </ul>
            <form
              className="mt-4 flex gap-2"
              onSubmit={(e) => { e.preventDefault(); add(day, inputs[day] ?? ""); }}
            >
              <input
                value={inputs[day] ?? ""}
                onChange={(e) => setInputs((i) => ({ ...i, [day]: e.target.value }))}
                placeholder="Tambah langkah…"
                aria-label={`Tambah langkah ${day}`}
                className="min-w-0 flex-1 rounded-[6px] border border-muted bg-ivory px-3 py-2 text-sm"
              />
              <button type="submit" className="btn-primary !px-3 !py-2">+</button>
            </form>
          </section></Reveal>
        ))}
      </div>

      <Reveal><section className="card">
        <h2 className="font-serif text-lg font-medium">Ide langkah kecil</h2>
        <p className="text-sm text-dim">Klik untuk menambahkan ke Hari 1.</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {SUGGEST.map((s) => (
            <button key={s} type="button" className="chip" onClick={() => add("Hari 1", s)}>{s}</button>
          ))}
        </div>
      </section></Reveal>

      <Reveal><Breathing /></Reveal>
    </div>
  );
}
