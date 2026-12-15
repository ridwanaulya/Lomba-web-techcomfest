"use client";
import { useMemo, useState } from "react";
import { motion } from "motion/react";
import CrisisBanner from "@/components/CrisisBanner";
import Disclaimer from "@/components/Disclaimer";
import { useLocalStorage } from "@/lib/useLocalStorage";

const CRISIS = "Muncul keinginan menyakiti diri / merasa dalam bahaya";

const STEPS = [
  {
    key: "feelings",
    title: "Apa yang sedang kamu rasakan saat ini?",
    hint: "Boleh pilih lebih dari satu.",
    multi: true,
    options: ["Cemas", "Lelah fisik/mental", "Kewalahan tugas", "Sulit fokus", "Hilang motivasi", "Sedih berkepanjangan", "Mudah marah", "Merasa kesepian", CRISIS],
  },
  {
    key: "duration",
    title: "Berapa lama perasaan ini berlangsung?",
    hint: "Pilih satu.",
    multi: false,
    options: ["Beberapa hari", "Lebih dari 2 minggu", "Berbulan-bulan"],
  },
  {
    key: "source",
    title: "Apa sumber tekanan utamanya?",
    hint: "Pilih satu yang paling terasa.",
    multi: false,
    options: ["Beban akademik/tugas", "Konflik relasi", "Masalah finansial", "Adaptasi kampus", "Perundungan/tekanan lingkungan"],
  },
  {
    key: "impact",
    title: "Bagaimana dampaknya pada keseharian?",
    hint: "Boleh pilih lebih dari satu.",
    multi: true,
    options: ["Sulit tidur", "Kuliah terganggu", "Menarik diri dari teman", "Nafsu makan berubah", CRISIS],
  },
] as const;

type Answers = Record<string, string[]>;
const EMPTY: Answers = { feelings: [], duration: [], source: [], impact: [] };

function buildMemo(a: Answers, date: string) {
  const list = (k: string) => (a[k]?.length ? a[k].join(", ") : "-");
  return [
    "RINGKASAN CERITA PRIBADI — Langkah Pertama",
    `Dibuat: ${date}`,
    "",
    `Perasaan yang dialami : ${list("feelings")}`,
    `Durasi                : ${list("duration")}`,
    `Pemicu utama          : ${list("source")}`,
    `Dampak sehari-hari    : ${list("impact")}`,
    "",
    "Catatan: ringkasan ini dibuat sendiri oleh pengguna sebagai bahan pembuka percakapan dengan konselor/tenaga profesional. Ini bukan diagnosis.",
  ].join("\n");
}

export default function CeritaPage() {
  const [answers, setAnswers, ready] = useLocalStorage<Answers>("lp_cerita", EMPTY);
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const [copied, setCopied] = useState(false);

  const crisis = useMemo(
    () => Object.values(answers).some((v) => v.includes(CRISIS)),
    [answers]
  );

  const current = STEPS[step];
  const selected = answers[current.key] ?? [];

  function toggle(opt: string) {
    setAnswers((prev) => {
      const cur = prev[current.key] ?? [];
      const next = current.multi
        ? cur.includes(opt) ? cur.filter((x) => x !== opt) : [...cur, opt]
        : [opt];
      return { ...prev, [current.key]: next };
    });
  }

  const memo = buildMemo(answers, new Date().toLocaleDateString("id-ID", { dateStyle: "long" }));

  async function copy() {
    try {
      await navigator.clipboard.writeText(memo);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      alert("Gagal menyalin. Silakan salin teks secara manual.");
    }
  }

  function download() {
    const url = URL.createObjectURL(new Blob([memo], { type: "text/plain;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "ringkasan-cerita-langkah-pertama.txt";
    a.click();
    URL.revokeObjectURL(url);
  }

  function reset() {
    setAnswers(EMPTY);
    setStep(0);
    setDone(false);
  }

  if (!ready) return <p className="text-dim">Memuat…</p>;

  return (
    <div className="mx-auto max-w-2xl space-y-8">
      {crisis && <CrisisBanner />}
      <header>
        <p className="eyebrow">Langkah 1 · Bercerita</p>
        <h1 className="font-serif text-3xl font-medium sm:text-4xl">Cerita Pertama</h1>
        <p className="mt-2 text-ink/80">
          Empat pertanyaan singkat untuk membantumu merangkum apa yang sedang terjadi.
        </p>
      </header>
      <Disclaimer />

      {!done ? (
        <motion.section key={step} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="card" aria-live="polite">
          <div className="mb-4 flex items-center justify-between text-sm text-dim">
            <span>Langkah {step + 1} dari {STEPS.length}</span>
            <div className="h-1.5 w-32 rounded-full border border-muted bg-ivory" aria-hidden>
              <div
                className="h-full rounded-full bg-burgundy"
                style={{ width: `${((step + 1) / STEPS.length) * 100}%` }}
              />
            </div>
          </div>
          <h2 className="font-serif text-2xl font-medium">{current.title}</h2>
          <p className="mt-1 text-sm text-dim">{current.hint}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {current.options.map((o) => {
              const on = selected.includes(o);
              return (
                <button
                  key={o}
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggle(o)}
                  className={`chip ${on ? "chip-active" : ""}`}
                >
                  {o}
                </button>
              );
            })}
          </div>
          <div className="mt-8 flex justify-between gap-3">
            <button
              type="button"
              className="btn-secondary"
              disabled={step === 0}
              onClick={() => setStep(step - 1)}
            >
              Kembali
            </button>
            {step < STEPS.length - 1 ? (
              <button type="button" className="btn-primary" disabled={!selected.length} onClick={() => setStep(step + 1)}>
                Lanjut
              </button>
            ) : (
              <button type="button" className="btn-primary" disabled={!selected.length} onClick={() => setDone(true)}>
                Lihat Ringkasan
              </button>
            )}
          </div>
        </motion.section>
      ) : (
        <motion.section initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="card space-y-4">
          <h2 className="font-serif text-2xl font-medium">Ringkasan Cerita Pribadi</h2>
          <pre className="whitespace-pre-wrap rounded-[6px] border border-muted bg-ivory p-4 font-sans text-sm">
            {memo}
          </pre>
          <div className="flex flex-col gap-3 sm:flex-row">
            <button type="button" className="btn-primary" onClick={copy}>
              {copied ? "Tersalin ✓" : "Salin Ringkasan untuk Konselor"}
            </button>
            <button type="button" className="btn-primary" onClick={download}>
              Unduh Catatan (.txt)
            </button>
          </div>
          <div className="flex flex-wrap gap-3 text-sm">
            <a href="/bantuan" className="underline text-burgundy">Cari bantuan yang tepat →</a>
            <button type="button" className="underline text-dim" onClick={() => setDone(false)}>Ubah jawaban</button>
            <button type="button" className="underline text-dim" onClick={reset}>Hapus & mulai ulang</button>
          </div>
        </motion.section>
      )}
    </div>
  );
}
