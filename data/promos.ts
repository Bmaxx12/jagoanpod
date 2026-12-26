export type Promo = {
  id: string;
  badge: string; // label besar di banner, mis. "Bonus saldo"
  title: string;
  summary: string;
  terms: string[]; // syarat & cara klaim
  cta: { label: string; href: string };
  until?: string; // berlaku sampai, teks bebas. Hapus entri lalu build ulang setelah promo berakhir.
  example?: boolean; // true = contoh, hanya tampil saat `npm run dev`
};

// Tulis promo asli di sini tanpa `example`. Entri `example: true` cuma muncul di dev,
// supaya layout bisa dicek tanpa memajang promo palsu di website live.
const promos: Promo[] = [
  {
    id: "contoh-bonus-topup",
    example: true,
    badge: "Bonus saldo",
    title: "Contoh: bonus saldo top-up pertama",
    summary: "Tulis ringkasan promo di sini, misalnya berapa persen bonusnya dan minimal top-up.",
    terms: ["Siapa yang bisa ikut.", "Minimal top-up.", "Kapan bonusnya masuk."],
    cta: { label: "Klaim bonus", href: "/promo/" },
    until: "tanggal berakhir",
  },
  {
    id: "contoh-diskon-model",
    example: true,
    badge: "Diskon model",
    title: "Contoh: diskon harga model tertentu",
    summary: "Tulis model apa yang didiskon dan berapa potongannya.",
    terms: ["Model yang ikut promo.", "Perlu kode atau otomatis.", "Kapan harga kembali normal."],
    cta: { label: "Lihat harga", href: "/harga/" },
    until: "tanggal berakhir",
  },
];

export const visiblePromos = promos.filter((p) => !p.example || process.env.NODE_ENV === "development");
