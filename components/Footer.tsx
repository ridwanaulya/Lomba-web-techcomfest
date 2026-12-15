import Link from "next/link";
import Disclaimer from "./Disclaimer";

const LINKS = [
  { href: "/cerita", label: "Cerita Pertama" },
  { href: "/bantuan", label: "Peta Bantuan" },
  { href: "/langkah-kecil", label: "Langkah Kecil" },
  { href: "/dasbor", label: "Dasbor Kampus" },
];

export default function Footer() {
  return (
    <footer className="relative z-10 mt-16 border-t border-muted/40 bg-ivory">
      <div className="mx-auto max-w-[1440px] space-y-8 px-4 py-12 sm:px-8 lg:px-12">
        <Disclaimer />

        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="font-serif text-xl font-medium text-ink">Langkah Pertama</p>
            <p className="mt-2 max-w-md text-sm text-dim">
              Teman awal sebelum bertemu konselor. Ceritamu tidak dikirim ke mana pun, hanya
              tersimpan di perangkatmu dan bisa kamu hapus kapan saja.
            </p>
          </div>
          <nav aria-label="Tautan footer" className="md:col-span-6 md:justify-self-end">
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink/80">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-burgundy">{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <p className="border-t border-muted/40 pt-6 text-xs text-dim">
          © {new Date().getFullYear()} Langkah Pertama
        </p>
      </div>
    </footer>
  );
}
