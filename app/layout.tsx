import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Langkah Pertama — Navigator Bantuan Kesehatan Mental Mahasiswa",
  description:
    "Navigator bantuan kesehatan mental & akademik bagi mahasiswa. Bukan alat diagnosis, bukan pengganti psikolog.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body className="min-h-screen bg-ivory font-sans text-ink antialiased">
        <Header />
        <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
