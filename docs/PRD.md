# PRD — Website Jagoanpod (v1, landing)

## 1. Ringkasan
Jagoanpod menjual akses API ke banyak model AI dengan sistem prabayar. Pengguna top-up pakai QRIS (Rupiah), dapat satu API key, lalu memakainya di Cursor, Claude Code, Cline, n8n, atau SDK OpenAI/Anthropic dengan mengganti base URL.

Website v1 bertugas: menjelaskan produk dengan cepat, menampilkan harga, mengajari cara setup, dan mengarahkan pengunjung ke halaman daftar (`REGISTER_URL`).

## 2. Target pengguna
Utama: **mahasiswa IT dan vibe coder pemula di Indonesia**
- Baru mulai pakai Cursor / Claude Code / n8n
- Tidak punya kartu kredit luar negeri
- Bingung cara setting API key dan base URL
- Sensitif harga, ingin mulai dari nominal kecil

Sekunder: developer indie dan tim kecil yang ingin bayar dalam Rupiah.

## 3. Positioning
> Jadi jagoan ngoding pakai AI premium, tanpa kartu kredit. Top-up QRIS mulai Rp10.000, ada panduan sampai bisa.

Pembeda yang ditonjolkan: **gampang mulainya** (panduan langkah demi langkah untuk pemula) dan **bayar Rupiah**, bukan sekadar murah.

## 4. Halaman & isi

### 4.1 Landing `/`
1. **Hero**
   - H1: "Satu API key, semua model AI."
   - Sub: "Top-up pakai QRIS mulai Rp10.000. Langsung pakai di Cursor, Claude Code, atau aplikasi kamu, tanpa kartu kredit."
   - Tombol utama: "Daftar sekarang" → `REGISTER_URL`
   - Tombol kedua: "Salin untuk agent" → salin instruksi setup (base URL, daftar model, arti error) untuk ditempel ke AI agent
   - Visual kanan: blok kode contoh request dengan tabs **OpenAI** (`API_BASE_URL/chat/completions`) dan **Anthropic** (`ANTHROPIC_BASE_URL/v1/messages`), model contoh `claude-sonnet-5-5`. Pengunjung bisa ganti model; harga dan contoh biaya ikut berubah.
   - Baris angka: hanya fakta dari data sendiri (jumlah model, pemilik model, minimal top-up). TIDAK ada angka statistik pengguna/token.

2. **Cara kerja (3 langkah)**
   1. Top-up QRIS — "Bayar dari m-banking atau e-wallet mana aja, mulai Rp10.000."
   2. Bikin API key — "Satu key buat semua model. Bisa kasih limit biar aman."
   3. Tempel & pakai — "Ganti base URL di Cursor atau SDK kamu, selesai."

3. **Kenapa Jagoanpod** (4 kartu)
   - Bayar Rupiah via QRIS, tanpa kartu kredit
   - Satu endpoint, kompatibel format OpenAI & Anthropic
   - Prabayar, bayar sesuai pemakaian, tanpa langganan
   - Panduan ramah pemula + support bahasa Indonesia

4. **Harga ringkas** — 5–6 model dengan `popular: true` dari `data/models.ts`. Kolom: Model, Input / 1 jt token, Output / 1 jt token. Link "Lihat semua harga" → `/harga`. Catatan kecil: "Harga dalam Rupiah per 1 juta token, per {waktu pengecekan live, atau PRICES_UPDATED_AT}. Harga bisa berubah."

5. **Integrasi** — grid nama alat yang kompatibel: Cursor, Claude Code, Cline, Continue, n8n, OpenAI SDK, Anthropic SDK. Item yang punya panduan diberi link.

6. **FAQ** (accordion, dari `data/faq.ts`):
   - Apa itu Jagoanpod?
   - Gimana cara bayarnya? → QRIS dari m-banking/e-wallet, minimal Rp10.000, maksimal Rp10.000.000 per top-up. Saldo dalam Rupiah.
   - Saldo bisa di-refund? → DRAF: "Saldo yang sudah masuk tidak bisa diuangkan kembali." (TODO: konfirmasi)
   - Model apa aja yang tersedia? → sebut beberapa, link ke `/harga`.
   - Apakah isi prompt saya disimpan? → DRAF: "Isi prompt dan jawaban tidak disimpan. Yang dicatat hanya data pemakaian seperti model, jumlah token, biaya, dan waktu." (TODO: konfirmasi)
   - Saldo habis, apa yang terjadi? → request ditolak dengan error 402 sampai top-up lagi.
   - Bisa dipakai di Cursor / Claude Code? → bisa, link docs.
   - Kena error 401 / 429? → 401 = API key salah atau dicabut, 429 = terlalu banyak request, tunggu sebentar.

7. **CTA penutup** — "Siap jadi jagoan? Mulai dari Rp10.000." + tombol Daftar.

8. **Footer** — logo, tagline, link: Model, Harga, Docs, Ketentuan, Privasi, email support (`SUPPORT_EMAIL`), sosmed `@jagoanpod` (placeholder), © {tahun} Jagoanpod.

### 4.2 Harga `/harga`
- Tabel lengkap dari data live (cadangan `data/models.ts`), dikelompokkan per provider.
- Kolom: Model (nama API, font mono), Provider, Context, Input / 1 jt token, Output / 1 jt token.
- Model dengan tarif prompt panjang menampilkan batas dan harganya di bawah harga biasa.
- Pencarian sederhana di sisi client (filter nama model).
- Bagian "Cara bayar": QRIS, minimal Rp10.000, saldo dalam Rupiah, tanpa langganan.
- Teks kecil: "Harga per {waktu pengecekan live, atau PRICES_UPDATED_AT}. Harga terbaru selalu ada di dashboard."

### 4.2b Paket `/paket` (pengganti Promo)
- Kartu paket token dari `data/packages.ts`: nama, harga, jumlah token, masa aktif, batas beli, model, tombol beli ke `PACKAGES_URL`.
- Isinya salinan paket yang aktif di router. Data paket di router butuh login, jadi tidak bisa live.
- Kosong = `noindex` dan tidak tampil di menu, footer, atau sitemap. Otomatis muncul setelah ada isinya.
- Jangan klaim "lebih hemat": dibanding bayar per token, hasilnya tergantung rasio input/output.

### 4.2c Model `/model`
- Kartu semua model dari data live: nama, ID + tombol salin, harga input/output, kemampuan, context.
- Di atas: "Lagi diskon" (hanya kalau ada) dan "Populer" (`popular: true`, pilihan kami, bukan statistik).
- Label diskon asli dari router, diambil saat build (`lib/discounts.ts`). Ganti diskon di router = build ulang website.
- Filter: Semua, Diskon (kalau ada), Vision, Reasoning, Embedding. Pencarian nama, ID, dan provider.
- Kemampuan hanya dari data API. Logo asli model dipakai sebagai penanda, dengan keterangan bukan partner resmi.

### 4.2d Template project `/integrasi/template`
- Isi dari `data/templates.ts`. Kosong = "Template segera hadir", halamannya `noindex` dan tidak tampil di menu atau sitemap. Otomatis muncul setelah ada isinya.

### 4.3 Docs `/docs`
Satu halaman dengan daftar isi bernomor: mulai cepat, autentikasi, endpoint, chat completions, kirim gambar, Responses API, Anthropic Messages, streaming, coding agents (Claude Code, Cursor, Cline, Continue), error. Semua URL dari `lib/config.ts`. Base URL untuk Claude Code dan Anthropic SDK TANPA `/v1`. Link `/panduan/*` lama dialihkan lewat `public/.htaccess`.

### 4.4 Ketentuan `/ketentuan` & Privasi `/privasi`
Kerangka draf (judul bagian + poin singkat), banner "Draf — sedang ditinjau". Poin minimal ketentuan: layanan prabayar, saldo tidak bisa diuangkan (DRAF), larangan penyalahgunaan (spam, konten ilegal, penipuan), akun bisa dinonaktifkan jika melanggar. Jangan mengklaim kepatuhan hukum tertentu.

### 4.5 404
Ikon logo + teks "Halaman ini nggak ketemu" + tombol kembali ke beranda.

## 5. Data model & harga (snapshot nyata, 27 Desember 2026)
Harga dan model aktif diambil live di browser dari `MODELS_URL` (`hooks/useModels.ts`), dikonversi ke Rupiah dengan `IDR_PER_USD`. Data di bawah adalah cadangan: tampil sebelum data live masuk atau kalau API gagal. Harga jual dalam Rupiah per 1 juta token, simpan di `data/models.ts`:

```ts
export type Model = {
  id: string;          // nama model di API
  name: string;        // nama tampilan
  provider: "Anthropic" | "OpenAI" | "Google" | "DeepSeek";
  contextK: number;    // context window dalam ribu token
  inputIdrPer1M: number;
  outputIdrPer1M: number | null; // null untuk embedding
  type: "chat" | "embedding";
  popular?: boolean;
  vision?: boolean;    // bisa membaca gambar
  reasoning?: boolean;
  long?: { aboveK: number; inputIdrPer1M: number; outputIdrPer1M: number | null }; // tarif kalau prompt lebih dari aboveK ribu token
};

export const models: Model[] = [
  { id: "claude-sonnet-5-5", name: "Claude Sonnet 5.5", provider: "Anthropic", contextK: 1000, inputIdrPer1M: 43680, outputIdrPer1M: 218400, type: "chat", popular: true, vision: true },
  { id: "claude-haiku-5-5", name: "Claude Haiku 5.5", provider: "Anthropic", contextK: 1000, inputIdrPer1M: 2184, outputIdrPer1M: 10920, type: "chat", long: { aboveK: 100, inputIdrPer1M: 10920, outputIdrPer1M: 54600 }, popular: true, vision: true },
  { id: "gpt-5.6-sol", name: "GPT-5.6 Sol", provider: "OpenAI", contextK: 922, inputIdrPer1M: 109200, outputIdrPer1M: 655200, type: "chat", long: { aboveK: 272, inputIdrPer1M: 174720, outputIdrPer1M: 655200 }, vision: true },
  { id: "gpt-5.6-terra", name: "GPT-5.6 Terra", provider: "OpenAI", contextK: 922, inputIdrPer1M: 43680, outputIdrPer1M: 262080, type: "chat", long: { aboveK: 272, inputIdrPer1M: 87360, outputIdrPer1M: 393120 }, popular: true, vision: true },
  { id: "gpt-6-luna", name: "GPT-6 Luna", provider: "OpenAI", contextK: 1050, inputIdrPer1M: 2184, outputIdrPer1M: 10920, type: "chat", long: { aboveK: 272, inputIdrPer1M: 4368, outputIdrPer1M: 16380 }, popular: true, reasoning: true },
  { id: "gemini/gemini-3.1-pro-preview", name: "Gemini 3.1 Pro (preview)", provider: "Google", contextK: 1048, inputIdrPer1M: 43680, outputIdrPer1M: 262080, type: "chat", long: { aboveK: 200, inputIdrPer1M: 87360, outputIdrPer1M: 393120 }, vision: true, reasoning: true },
  { id: "gemini/gemini-3.8-flash", name: "Gemini 3.8 Flash", provider: "Google", contextK: 1048, inputIdrPer1M: 16380, outputIdrPer1M: 81900, type: "chat", popular: true, vision: true },
  { id: "gemini/gemini-3.5-flash-lite", name: "Gemini 3.5 Flash Lite", provider: "Google", contextK: 1048, inputIdrPer1M: 6552, outputIdrPer1M: 54600, type: "chat", vision: true },
  { id: "deepseek-v4-flash", name: "DeepSeek V4 Flash", provider: "DeepSeek", contextK: 1000, inputIdrPer1M: 3276, outputIdrPer1M: 13104, type: "chat", popular: true, vision: true, reasoning: true },
  { id: "text-embedding-3-small", name: "Text Embedding 3 Small", provider: "OpenAI", contextK: 8, inputIdrPer1M: 437, outputIdrPer1M: null, type: "embedding" },
];
```
Format harga dengan `lib/format.ts` (mis. `Rp43.680`). Jangan menambah model yang tidak ada di daftar ini atau di data live.

## 6. SEO
- Title default: "Jagoanpod — API AI Bayar QRIS Rupiah"
- Description: "Satu API key untuk Claude, GPT, Gemini, dan DeepSeek. Top-up QRIS mulai Rp10.000, langsung pakai di Cursor dan Claude Code."
- `og.png` 1200×630: logo + tagline di latar putih.
- Tahap berikutnya (bukan v1): halaman kata kunci seperti `/api-ai-murah`, `/api-claude-code-indonesia`.

## 7. Di luar cakupan v1
Dashboard pelanggan (sudah ada di `ROUTER_URL`), login/akun, pembayaran, leaderboard, blog, multi-bahasa, analytics (cukup siapkan slot di `layout.tsx`).

## 8. Kriteria selesai v1
- Semua halaman di atas ada dan saling terhubung.
- Semua tombol daftar/masuk memakai URL dari `lib/config.ts`.
- `npm run build` sukses, folder `out/` bisa dibuka statis.
- Lighthouse mobile: Performance, Accessibility, SEO ≥ 90.
- Tidak ada data palsu (review, statistik, partner).
