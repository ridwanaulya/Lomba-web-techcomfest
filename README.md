# Langkah Pertama

Navigator bantuan kesehatan mental & akademik untuk mahasiswa — **Techcomfest 2027**, Sub-Tema 3: Smart Lifestyle & Digital Wellbeing (SDG 3).

> Bukan pengganti tenaga medis profesional atau psikolog klinis. Jika Anda dalam kondisi darurat, silakan hubungi layanan krisis (Healing119: telepon 119 ext. 8 atau healing119.id).

Aplikasi ini **bukan** alat diagnosis, **bukan** pengganti psikolog, dan **bukan** chatbot curhat bebas.

## Fitur

| Halaman | Rute | Deskripsi |
| --- | --- | --- |
| Beranda | `/` | Hero, tiga pilar fitur, disclaimer etika |
| Cerita Pertama | `/cerita` | Form 4 langkah, deteksi krisis, memo ringkasan (salin / unduh `.txt`) |
| Peta Bantuan | `/bantuan` | Direktori layanan dengan filter kategori & biaya, panduan janji temu |
| Langkah Kecil | `/langkah-kecil` | Checklist 3 hari (autosave) dan pengingat napas 1 menit |
| Dasbor Kampus | `/dasbor` | Grafik agregat anonim (SVG), aturan privasi n ≥ 5 |

## Privasi & Etika

- Tanpa login, tanpa akun, tanpa database eksternal.
- Semua data disimpan lokal di `localStorage` browser pengguna.
- Jika terdeteksi indikasi krisis, banner prioritas Healing119 ditampilkan di bagian atas.
- Data dasbor bersifat ilustrasi; data agregat hanya ditampilkan jika responden n ≥ 5.

## Teknologi

Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS 3.

## Palet Warna (solid, tanpa gradien)

| Peran | Warna |
| --- | --- |
| Latar utama | `#F8F5F0` |
| Permukaan / kartu | `#EDE6DD` |
| Teks utama | `#1B1416` |
| Aksen / tombol | `#6E1F2F` |
| Teks sekunder / border | `#9A8F89` |

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Buka http://localhost:3000.

Build produksi:

```bash
npm run build
npm start
```

## Deploy ke Vercel

1. Push proyek ke GitHub.
2. Impor repositori di [vercel.com](https://vercel.com).
3. Deploy — Vercel mendeteksi Next.js otomatis, tanpa pengaturan tambahan.

## Struktur Proyek

```
app/            Halaman (App Router) dan layout
components/     Header, Footer, Disclaimer, CrisisBanner
lib/            Hook useLocalStorage
tailwind.config.ts   Token warna
```

## Catatan

- Data layanan di Peta Bantuan adalah contoh umum; ganti dengan kontak resmi kampus/wilayah Anda.
- Angka di Dasbor Kampus adalah data ilustrasi untuk demonstrasi prototipe.
