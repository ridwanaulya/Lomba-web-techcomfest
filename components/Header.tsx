"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

const NAV = [
  { href: "/", label: "Beranda" },
  { href: "/cerita", label: "Cerita Pertama" },
  { href: "/bantuan", label: "Peta Bantuan" },
  { href: "/langkah-kecil", label: "Langkah Kecil" },
  { href: "/dasbor", label: "Dasbor Kampus" },
];

export default function Header() {
  const path = usePathname();
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [path]);

  return (
    <header className="sticky top-0 z-40 border-b border-muted/40 bg-ivory">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-6 px-4 sm:px-8 lg:h-20 lg:px-12">
        {/* Kiri: Logo + monogram */}
        <Link href="/" className="flex items-center gap-3">
          <span
            aria-hidden
            className="flex h-8 w-8 items-center justify-center rounded-[6px] border border-burgundy bg-burgundy font-serif text-xs font-medium tracking-wider text-ivory"
          >
            LP
          </span>
          <span className="font-serif text-lg font-medium tracking-[-0.01em] text-ink sm:text-xl">
            Langkah Pertama
          </span>
        </Link>

        {/* Tengah: Navigasi desktop */}
        <nav aria-label="Navigasi utama" className="hidden items-center gap-1 lg:flex">
          {NAV.map((n) => {
            const active = path === n.href;
            return (
              <Link
                key={n.href}
                href={n.href}
                aria-current={active ? "page" : undefined}
                className={`relative px-4 py-2 text-sm transition-colors ${
                  active ? "text-burgundy" : "text-ink/80 hover:text-ink"
                }`}
              >
                {n.label}
                {active && (
                  <motion.span
                    layoutId={reduce ? undefined : "nav-underline"}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-x-4 bottom-0 h-[2px] bg-burgundy"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Kanan: Tombol CTA desktop + toggle mobile */}
        <div className="flex items-center gap-3">
          <Link
            href="/cerita"
            className="hidden rounded-[6px] border border-burgundy bg-burgundy px-5 py-2.5 text-sm font-normal text-ivory transition-colors hover:border-ink hover:bg-ink lg:inline-flex"
          >
            Mulai Cerita
          </Link>

          <button
            type="button"
            aria-label={open ? "Tutup menu navigasi" : "Buka menu navigasi"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-[6px] border border-muted/60 bg-ivory text-ink hover:border-burgundy lg:hidden"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 18 18"
              fill="none"
              aria-hidden
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            >
              {open ? (
                <>
                  <line x1="4" y1="4" x2="14" y2="14" />
                  <line x1="14" y1="4" x2="4" y2="14" />
                </>
              ) : (
                <>
                  <line x1="2.5" y1="5" x2="15.5" y2="5" />
                  <line x1="2.5" y1="9" x2="15.5" y2="9" />
                  <line x1="2.5" y1="13" x2="15.5" y2="13" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Menu Mobile */}
      <AnimatePresence initial={false}>
        {open && (
          <motion.nav
            id="mobile-nav"
            aria-label="Navigasi mobile"
            initial={reduce ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={reduce ? undefined : { opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-muted/40 bg-ivory lg:hidden"
          >
            <div className="mx-auto flex max-w-[1440px] flex-col gap-1 px-4 py-4 sm:px-8">
              {NAV.map((n) => {
                const active = path === n.href;
                return (
                  <Link
                    key={n.href}
                    href={n.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setOpen(false)}
                    className={`flex items-center justify-between rounded-[6px] px-3 py-2.5 text-sm ${
                      active
                        ? "border-l-2 border-burgundy bg-surface text-burgundy"
                        : "text-ink hover:bg-surface"
                    }`}
                  >
                    <span>{n.label}</span>
                    {active && <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-burgundy" />}
                  </Link>
                );
              })}
              <div className="mt-3 border-t border-muted/40 pt-3">
                <Link
                  href="/cerita"
                  onClick={() => setOpen(false)}
                  className="btn-primary w-full"
                >
                  Mulai Cerita
                </Link>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
