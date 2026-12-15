"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV = [
  { href: "/", label: "Beranda" },
  { href: "/cerita", label: "Cerita Pertama" },
  { href: "/bantuan", label: "Peta Bantuan" },
  { href: "/langkah-kecil", label: "Langkah Kecil" },
  { href: "/dasbor", label: "Dasbor Kampus" },
];

export default function Header() {
  const path = usePathname();
  return (
    <header className="border-b border-muted bg-ivory">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-4 sm:px-6 md:flex-row md:items-center md:justify-between">
        <Link href="/" className="font-serif text-xl font-bold text-burgundy">
          Langkah Pertama
        </Link>
        <nav aria-label="Navigasi utama" className="-mx-1 flex flex-wrap gap-1">
          {NAV.map((n) => {
            const active = path === n.href;
            return (
              <Link
                key={n.href}
                href={n.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-lg px-3 py-1.5 text-sm ${
                  active ? "bg-burgundy text-ivory" : "text-ink hover:bg-surface"
                }`}
              >
                {n.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
