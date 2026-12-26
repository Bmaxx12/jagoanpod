# Brand Guide — Jagoanpod

## Nama
- Tulis: **Jagoanpod** (satu kata, J kapital). Di wordmark, "Jagoan" berwarna navy dan "pod" berwarna biru.
- Email sementara: jagoanpod@gmail.com · sosmed: `@jagoanpod` (placeholder)

## Tagline
- Utama: "Satu key, semua AI. Bayar QRIS."
- Alternatif: "Jagoan ngoding pakai AI." / "Jadi jagoan, tanpa kartu kredit."

## Kepribadian & tone
- Gen Z, santai, percaya diri ("jagoan"), ramah pemula, tetap jelas dan bisa dipercaya.
- Pakai "kamu", bukan "Anda". Slang ringan boleh ("gas", "nggak ribet"), jangan berlebihan.
- Kalimat pendek. Hindari jargon tanpa penjelasan.
- Jujur soal batasan (saldo tidak bisa di-refund, harga bisa berubah, dll.).

Contoh benar: "Saldo habis? Request bakal ditolak sampai kamu top-up lagi."
Contoh salah: "Platform AI paling revolusioner dan termurah se-Indonesia!!!"

## Logo
File di `public/brand/` (PNG transparan):

| File | Pakai untuk |
|---|---|
| `jagoanpod-logo.png` | Navbar & footer di light mode (ikon + wordmark) |
| `jagoanpod-logo-light.png` | Navbar & footer di dark mode (bagian navy jadi putih) |
| `jagoanpod-icon.png` | Ikon saja, light mode |
| `jagoanpod-icon-light.png` | Ikon saja, dark mode |
| `jagoanpod-app-icon-blue.png` | Ikon aplikasi kotak biru (og image, avatar) |
| `jagoanpod-app-icon-dark.png` | Ikon aplikasi kotak navy |

Favicon & app icon ada di `app-icons/` → salin ke `app/` (`favicon.ico`, `icon.png`, `apple-icon.png`).

Aturan:
- Jangan mengubah bentuk, warna, atau proporsi logo; jangan menggambar ulang.
- Tinggi logo di navbar 28–32px. Ruang kosong di sekitar logo minimal setinggi huruf "o".
- Tampilkan versi light/dark sesuai tema (`dark:hidden` / `hidden dark:block`).
- File sekarang resolusi sedang. Kalau nanti ada SVG/resolusi tinggi, ganti dengan nama file yang sama.

Tidak ada maskot. Untuk dekorasi pakai motif dari logo:
- **Bintang kilau 4 sudut ✦** (biru)
- **Lengkungan "swoosh"** seperti bentuk J di ikon
Pakai tipis-tipis sebagai aksen, jangan memenuhi halaman.

## Warna
Palet resmi dari brand board:

| Token | Light | Dark | Pemakaian |
|---|---|---|---|
| `--primary` | `#3B82F6` | `#3B82F6` | aksen, ikon, highlight, ✦, border aktif |
| `--primary-strong` | `#2563EB` | `#60A5FA` | latar tombol utama (light), teks link |
| `--primary-foreground` | `#FFFFFF` | `#0B1B3F` | teks di atas tombol |
| `--ink` | `#0B1B3F` | `#F1F5FF` | teks utama |
| `--bg` | `#F1F5FF` | `#0B1B3F` | latar halaman |
| `--surface` | `#FFFFFF` | `#13264F` | kartu |
| `--muted` | `#475569` | `#94A3B8` | teks sekunder |
| `--line` | `#DCE4F5` | `#1F3463` | border |

Kontras (sudah dicek, WCAG AA ≥ 4.5:1):
- Teks putih di `#3B82F6` cuma **3.7:1 ❌** → tombol utama di light mode pakai latar `#2563EB` dengan teks putih (**5.2:1 ✅**). `#3B82F6` dipakai untuk aksen, bukan latar teks kecil.
- Link di latar `#F1F5FF`: pakai `#2563EB` (**4.7:1 ✅**), bukan `#3B82F6` (3.4:1 ❌).
- Dark mode: tombol `#60A5FA` dengan teks `#0B1B3F`, link `#60A5FA` di `#0B1B3F` (**6.7:1 ✅**).
- Teks utama `#0B1B3F` di `#F1F5FF` = **15.5:1 ✅**, teks sekunder `#475569` = **6.9:1 ✅**.

Catatan: biru di file logo tampil sedikit lebih terang daripada `#3B82F6`. Itu wajar, logo tidak perlu diwarnai ulang.

Default tema **light** (`#F1F5FF`). Petakan token ke tema Tailwind/shadcn (`primary` = `--primary-strong` untuk tombol).

## Tipografi
- Judul: **Plus Jakarta Sans** 800, tracking sedikit negatif (selaras dengan wordmark yang tebal dan membulat).
- Teks: **Plus Jakarta Sans** 400/500. Body 16–18px.
- Kode & angka harga: **JetBrains Mono**.

## Gaya visual
- Latar `#F1F5FF` bersih, banyak ruang kosong, kartu putih.
- Sudut membulat (radius 12–16px, ikon aplikasi ~24%), border tipis `--line`, bayangan halus kebiruan.
- Blok kode bergaya terminal gelap (`#0B1B3F`) dengan tombol copy.
- Ikon: lucide-react, stroke tipis, warna `--ink` atau `--primary`.
- Hindari gradient ramai, glassmorphism berlebihan, dan warna di luar palet.
