import { MAX_TOPUP_IDR, MIN_TOPUP_IDR } from "@/lib/config";
import { formatRupiah } from "@/lib/format";

export type Faq = { q: string; a: string; link?: { href: string; label: string } };

export const faqs: Faq[] = [
  {
    q: "Apa itu Jagoanpod?",
    a: "Jagoanpod itu AI API gateway prabayar. Kamu dapat satu base URL dan satu API key buat pakai banyak model AI, seperti Claude, GPT, Gemini, dan DeepSeek. Bayarnya pakai QRIS dalam Rupiah.",
  },
  {
    q: "Gimana cara bayarnya?",
    a: `Top-up pakai QRIS dari m-banking atau e-wallet. Minimal ${formatRupiah(MIN_TOPUP_IDR)}, maksimal ${formatRupiah(MAX_TOPUP_IDR)} per top-up. Saldo kamu tersimpan dalam Rupiah.`,
  },
  {
    q: "Saldo bisa di-refund?",
    // TODO: konfirmasi
    a: "Saldo yang sudah masuk tidak bisa diuangkan kembali.",
  },
  {
    q: "Model apa aja yang tersedia?",
    a: "Ada Claude Sonnet 5.5, GPT-5.6 Terra, Gemini 3.8 Flash, DeepSeek V4 Flash, dan lainnya.",
    link: { href: "/model/", label: "Lihat semua model" },
  },
  {
    q: "Apakah isi prompt saya disimpan?",
    // TODO: konfirmasi
    a: "Isi prompt dan jawaban tidak disimpan. Yang dicatat hanya data pemakaian seperti model, jumlah token, biaya, dan waktu.",
  },
  {
    q: "Saldo habis, apa yang terjadi?",
    a: "Request bakal ditolak dengan error 402 sampai kamu top-up lagi.",
  },
  {
    q: "Bisa dipakai di Cursor / Claude Code?",
    a: "Bisa. Tinggal ganti base URL dan API key.",
    link: { href: "/docs/#coding-agents", label: "Lihat caranya di Docs" },
  },
  {
    q: "Kena error 401 / 429?",
    a: "401 artinya API key salah atau sudah dicabut, jadi cek lagi key kamu. 429 artinya terlalu banyak request, tunggu sebentar lalu coba lagi.",
  },
];
