export const DISCLAIMER =
  "Bukan pengganti tenaga medis profesional atau psikolog klinis. Jika Anda dalam kondisi darurat, silakan hubungi layanan krisis.";

export default function Disclaimer() {
  return (
    <p role="note" className="rounded-[6px] border border-muted bg-surface px-4 py-3 text-sm text-ink">
      <strong className="text-burgundy">Penting: </strong>
      {DISCLAIMER}
    </p>
  );
}
