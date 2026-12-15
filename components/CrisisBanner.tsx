export default function CrisisBanner() {
  return (
    <section
      role="alert"
      className="rounded-[16px] border-2 border-ink bg-burgundy p-5 text-ivory sm:p-6"
    >
      <h2 className="font-serif text-xl font-medium sm:text-2xl">
        Kamu tidak sendirian. Bantuan tersedia sekarang.
      </h2>
      <p className="mt-2 text-sm sm:text-base">
        Jika kamu memiliki keinginan menyakiti diri atau berada dalam bahaya, segera hubungi
        Healing119 (Kemenkes) — layanan krisis gratis 24 jam.
      </p>
      <div className="mt-4 flex flex-col gap-3 sm:flex-row">
        <a
          href="tel:119,8"
          className="inline-flex items-center justify-center rounded-[6px] border border-ivory bg-ivory px-5 py-3 text-sm font-medium text-burgundy hover:bg-surface"
        >
          Hubungi 119 ext. 8
        </a>
        <a
          href="https://healing119.id"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center rounded-[6px] border border-ivory px-5 py-3 text-sm font-medium text-ivory hover:bg-ink"
        >
          Buka healing119.id
        </a>
      </div>
      <p className="mt-3 text-xs">
        Jika ada bahaya langsung, hubungi juga orang terdekat atau layanan gawat darurat setempat.
      </p>
    </section>
  );
}
