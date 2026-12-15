import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import VantaBackground from "@/components/VantaBackground";

export const metadata: Metadata = {
  title: "Langkah Pertama — Navigator Bantuan Kesehatan Mental Mahasiswa",
  description:
    "Navigator bantuan kesehatan mental & akademik bagi mahasiswa. Bukan alat diagnosis, bukan pengganti psikolog.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body className="min-h-screen bg-ivory font-sans text-ink antialiased">
        <SmoothScroll />
        <VantaBackground />
        <Header />
        <main className="relative z-10 mx-auto max-w-[1440px] px-4 py-12 sm:px-8 lg:px-12 lg:py-20">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
