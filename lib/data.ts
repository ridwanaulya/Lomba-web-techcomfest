// DATA DUMMY untuk prototipe. Ganti isi file ini dengan data layanan asli sebelum rilis publik.
// Satu-satunya kontak nyata: Healing119 (119 ext. 8 / healing119.id) - verifikasi sebelum rilis.

export type Cat = "Teman Sebaya" | "Konselor Kampus" | "Puskesmas/Klinik" | "Layanan Krisis";
export type Cost = "Gratis / Ditanggung Kampus" | "Terjangkau (< Rp 50rb)" | "Layanan Publik";

export interface Service {
  name: string;
  cat: Cat;
  cost: Cost;
  costLabel: string;
  desc: string;
  tags: string[];
  contact: string;
  flow: string;
  href?: string;
}

export const SERVICES: Service[] = [
  {
    name: "Unit Konseling Mahasiswa",
    cat: "Konselor Kampus",
    cost: "Gratis / Ditanggung Kampus",
    costLabel: "Gratis",
    desc: "Layanan konseling profesional di kampus untuk masalah akademik, relasi, dan emosi.",
    tags: ["Kerahasiaan Terjamin", "Tatap muka / daring"],
    contact: "Cek situs/akun resmi kampus atau datang ke gedung layanan kemahasiswaan.",
    flow: "Daftar via formulir/WhatsApp → pilih jadwal → sesi pertama (±45–60 menit).",
  },
  {
    name: "Peer Counselor / Konselor Sebaya",
    cat: "Teman Sebaya",
    cost: "Gratis / Ditanggung Kampus",
    costLabel: "Gratis",
    desc: "Mahasiswa terlatih yang siap mendengarkan tanpa menghakimi dan mengarahkan ke bantuan lanjutan.",
    tags: ["Ramah Mahasiswa", "Suasana santai"],
    contact: "Tanyakan ke BEM, himpunan psikologi, atau unit kemahasiswaan.",
    flow: "Hubungi kontak peer counselor → sepakati waktu → ngobrol santai.",
  },
  {
    name: "Puskesmas Terdekat",
    cat: "Puskesmas/Klinik",
    cost: "Terjangkau (< Rp 50rb)",
    costLabel: "BPJS / Terjangkau",
    desc: "Layanan kesehatan primer, termasuk poli kesehatan jiwa di banyak puskesmas.",
    tags: ["Poli Jiwa", "Menerima BPJS"],
    contact: "Datang langsung atau daftar lewat aplikasi Mobile JKN.",
    flow: "Bawa KTP/KTM & kartu BPJS → daftar poli umum/jiwa → pemeriksaan awal.",
  },
  {
    name: "Klinik Pratama / Layanan Psikologi Kampus",
    cat: "Puskesmas/Klinik",
    cost: "Terjangkau (< Rp 50rb)",
    costLabel: "Terjangkau",
    desc: "Klinik dengan tarif ramah mahasiswa untuk konsultasi awal.",
    tags: ["Tarif mahasiswa"],
    contact: "Tanyakan tarif sebelum datang.",
    flow: "Telepon/daftar daring → konsultasi awal → rujukan bila perlu.",
  },
  {
    name: "Healing119 / Kemenkes",
    cat: "Layanan Krisis",
    cost: "Layanan Publik",
    costLabel: "Gratis · 24 Jam",
    desc: "Layanan krisis kesehatan jiwa dari Kementerian Kesehatan, tersedia 24 jam.",
    tags: ["Layanan Krisis 24 Jam", "Gratis"],
    contact: "Telepon 119 ext. 8 atau kunjungi healing119.id.",
    flow: "Telepon 119 → tekan ext. 8 → ceritakan kondisimu kepada petugas.",
    href: "tel:119,8",
  },
];
