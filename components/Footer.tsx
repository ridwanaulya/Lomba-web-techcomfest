import Disclaimer from "./Disclaimer";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-muted bg-ivory">
      <div className="mx-auto max-w-6xl space-y-3 px-4 py-8 text-sm text-muted sm:px-6">
        <Disclaimer />
        <p>
          Privasi: tidak ada login, tidak ada database. Semua ringkasan dan progres hanya
          tersimpan di localStorage browser perangkatmu.
        </p>
        <p>Langkah Pertama — Techcomfest 2027 · Smart Lifestyle &amp; Digital Wellbeing · SDG 3</p>
      </div>
    </footer>
  );
}
