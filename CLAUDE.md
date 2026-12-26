# CLAUDE.md — Jagoanpod Landing Page

Baca file ini dulu sebelum mengerjakan apa pun di repo ini.

Repo: https://github.com/Bmaxx12/jagoanpod.git

## Tentang project
Jagoanpod adalah layanan **AI API gateway prabayar** untuk pengguna Indonesia: satu base URL dan satu API key untuk banyak model AI (Claude, GPT, Gemini, DeepSeek), top-up pakai **QRIS dalam Rupiah**, tanpa kartu kredit. Saldo pelanggan disimpan dalam **Rupiah**.

Repo ini **hanya berisi landing page / website pemasaran**. Bagian lain SUDAH JADI dan BUKAN bagian repo ini:
- Dashboard pelanggan (daftar, login, top-up, API key, usage, playground) → sudah tersedia di `ROUTER_URL`
- Endpoint API → `ROUTER_URL/v1`

Jangan membuat sistem login, database, payment, atau backend apa pun di repo ini.

Dokumen pendukung:
- `docs/PRD.md` — isi halaman, target pengguna, copy, data model & harga
- `docs/BRAND.md` — logo, warna, font, tone
- `docs/TASKS.md` — urutan pengerjaan

## Tech stack
- Next.js (App Router) + TypeScript
- Tailwind CSS
- shadcn/ui (button, card, accordion, badge, tabs, input)
- lucide-react untuk ikon
- Font via `next/font/google`: Plus Jakarta Sans (teks & judul), JetBrains Mono (kode & angka harga)

## Batasan deployment (PENTING)
Website di-deploy sebagai **static export** ke shared hosting cPanel (folder `out/` di-upload ke folder addon domain). Karena itu:

- `next.config.ts` wajib berisi:
  ```ts
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
  ```
- DILARANG: Route Handlers (`app/api/*`), Server Actions, `cookies()`, `headers()`, middleware, ISR/`revalidate`, dynamic route tanpa `generateStaticParams`.
- Data yang berubah (harga model) disimpan sebagai file statis di `data/`. Kalau nanti butuh data live, ambil di browser (client component + `fetch`), bukan di server.
- `npm run build` harus selalu sukses dan menghasilkan folder `out/`.

## Konfigurasi terpusat
Semua URL eksternal hanya didefinisikan di `lib/config.ts`. Jangan hardcode URL di komponen.

```ts
export const SITE_URL = "https://jagoanpod.id";
// Alamat dashboard + API yang aktif sekarang.
export const ROUTER_URL = "https://router.jagoanpod.id";
export const API_BASE_URL = `${ROUTER_URL}/v1`;   // untuk OpenAI SDK, Cursor
export const ANTHROPIC_BASE_URL = ROUTER_URL;      // untuk Anthropic SDK, Claude Code (tanpa /v1)
export const REGISTER_URL = `${ROUTER_URL}/register`;
export const LOGIN_URL = `${ROUTER_URL}/login`;
export const DASHBOARD_URL = `${ROUTER_URL}/dashboard`;
export const SUPPORT_EMAIL = "jagoanpod@gmail.com"; // TODO: ganti ke support@<domain-asli> kalau sudah ada
export const MIN_TOPUP_IDR = 10000;
export const MAX_TOPUP_IDR = 10000000;
export const MODELS_URL = `${API_BASE_URL}/models`;  // harga live
export const IDR_PER_USD = 18200;                   // samakan dengan kurs router
export const PRICES_UPDATED_AT = "27 Desember 2026"; // tanggal snapshot
```

Kalau ragu soal domain asli, TANYA dulu ke user, jangan menebak.

## Struktur folder
```
app/
  layout.tsx          # font, metadata default, Navbar, Footer
  page.tsx            # landing utama
  harga/page.tsx
  paket/page.tsx
  integrasi/template/page.tsx # template project, isi dari data/templates.ts
  model/page.tsx              # kartu semua model + filter
  docs/page.tsx               # satu halaman docs, contoh kode di components/docs/samples.ts
  ketentuan/page.tsx
  privasi/page.tsx
  sitemap.ts
  robots.ts
  not-found.tsx
  favicon.ico, icon.png, apple-icon.png   # dari app-icons/
components/
  layout/   (Navbar, Footer)
  sections/ (Hero, HowItWorks, Why, Pricing, Integrations, FAQ, CTA)
  ui/       (shadcn)
  CodeBlock.tsx  # blok kode + tombol copy
  Logo.tsx       # logo light/dark otomatis
data/
  models.ts   # daftar model & harga (snapshot, lihat PRD)
  faq.ts
  templates.ts # template project, kosong = "segera hadir"
  packages.ts # salinan paket token yang aktif di router, disamakan manual
lib/
  config.ts
  format.ts   # format Rupiah
public/
  brand/      # logo (SUDAH ADA, lihat docs/BRAND.md)
  og.png
app-icons/    # favicon.ico, icon.png, apple-icon.png → salin ke app/ saat setup
```

## Aset brand
- Logo final ada di `public/brand/`. Pakai apa adanya: jangan menggambar ulang, mengubah warna, atau membuat versi SVG sendiri.
- Tampilkan versi light/dark sesuai tema (lihat `docs/BRAND.md`).
- Tidak ada maskot. Ilustrasi cukup memakai motif dari logo (bintang kilau ✦ dan lengkungan "swoosh") plus ikon lucide.

## Aturan konten
- Bahasa utama: **Bahasa Indonesia** santai tapi jelas (lihat `docs/BRAND.md`). Istilah teknis (API key, base URL, token) tetap bahasa Inggris.
- **Jangan mengarang data.** Jagoanpod produk baru, jadi:
  - TIDAK ADA testimoni/review palsu, jumlah pengguna palsu, statistik token palsu, atau logo "dipercaya oleh".
  - Harga hanya dari `useModels()` (live dari `MODELS_URL`, cadangan `data/models.ts`), selalu tampilkan tanggalnya lewat `PriceDate`. `IDR_PER_USD` harus sama dengan kurs di router.
  - Teks `ketentuan` dan `privasi` adalah draf, beri banner "Draf — sedang ditinjau".
  - Jawaban FAQ bertanda DRAF di PRD tetap diberi komentar `{/* TODO: konfirmasi */}`.
- Jangan menyebut nama SumoRouter atau Sumopod di halaman publik.
- Jangan membuat klaim yang tidak bisa dibuktikan ("termurah se-Indonesia", "100% uptime").
- Nama model/alat pihak ketiga (Claude, GPT, Cursor, dll.) hanya disebut sebagai yang kompatibel; jangan pakai logo mereka seolah-olah partner. Logo alat boleh di bagian "Bisa dipakai di" (`components/ToolIcon.tsx`), satu warna, dengan keterangan bukan partner resmi. Logo model asli boleh di halaman Model (`components/ModelLogo.tsx`), dengan keterangan yang sama.

## Kualitas
- Mobile-first, rapi dari 360px sampai desktop lebar.
- Aksesibilitas: HTML semantik, kontras sesuai `docs/BRAND.md`, `alt` pada gambar, fokus keyboard terlihat, link "lewati ke konten".
- Dark mode via class `dark` (toggle di navbar), default selalu gelap (hitam), tidak ikut sistem.
- SEO: `metadata` per halaman (title, description, openGraph), `sitemap.ts`, `robots.ts`, satu `<h1>` per halaman.
- Minim JavaScript di client: default server component, `"use client"` hanya untuk interaksi (toggle tema, copy, tabs, accordion, pencarian harga).

## Perintah
```bash
npm run dev     # localhost:3000
npm run build   # harus menghasilkan out/
npm run lint
```

## Cara kerja dengan Claude
- Kerjakan per fase di `docs/TASKS.md`, centang setiap tugas yang selesai.
- Setelah tiap fase: jalankan `npm run build` dan `npm run lint`, perbaiki error, lalu commit dengan pesan jelas.
- Kalau ada keputusan desain/konten yang tidak tertulis di docs, tanya dulu, jangan menebak.
