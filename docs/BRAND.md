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

File berakhiran `-sm.png` adalah versi kecil dari file yang sama, dipakai di website supaya ringan. `app/icon.png` juga versi 192px dari `app-icons/icon.png`. Kalau logo diganti, buat ulang versi kecilnya.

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
| `--ink` | `#0B1B3F` | `#F4F4F5` | teks utama |
| `--bg` | `#FFFFFF` | `#121214` | latar halaman |
| `--surface` | `#FFFFFF` | `#1B1B1E` | kartu |
| `--muted` | `#52525B` | `#A1A1AA` | teks sekunder |
| `--line` | `#E4E4E7` | `#2E2E33` | border |

Kontras (sudah dicek, WCAG AA ≥ 4.5:1):
- Teks putih di `#3B82F6` cuma **3.7:1 ❌** → tombol utama di light mode pakai latar `#2563EB` dengan teks putih (**5.2:1 ✅**). `#3B82F6` dipakai untuk aksen, bukan latar teks kecil.
- Link di latar putih: pakai `#2563EB` (**5.2:1 ✅**), bukan `#3B82F6` (3.7:1 ❌).
- Dark mode: tombol `#60A5FA` dengan teks `#0B1B3F`, link `#60A5FA` di `#121214` (**7.4:1 ✅**).
- Teks utama `#0B1B3F` di putih = **16.9:1 ✅**, teks sekunder `#52525B` = **7.7:1 ✅**.

Catatan: biru di file logo tampil sedikit lebih terang daripada `#3B82F6`. Itu wajar, logo tidak perlu diwarnai ulang.

Default tema **dark** (hitam), tidak ikut sistem. Mode light tetap putih, bukan kebiruan. Petakan token ke tema Tailwind/shadcn (`primary` = `--primary-strong` untuk tombol).

## Tipografi
- Judul: **Plus Jakarta Sans** 800, tracking sedikit negatif (selaras dengan wordmark yang tebal dan membulat).
- Teks: **Plus Jakarta Sans** 400/500. Body 16–18px.
- Kode & angka harga: **JetBrains Mono**.

## Gaya visual
- Latar putih dengan tekstur titik abu tipis (`--dot` di `app/globals.css`), bukan kebiruan. Biru hanya untuk aksen (tombol, link, ikon). Kartu putih dengan border abu tipis.
- Animasi di bagian akhir `app/globals.css`; efek muncul saat scroll lewat atribut `data-reveal` di dalam `components/Reveal.tsx`, wajib mati saat `prefers-reduced-motion`. Cahaya biru di hero hanya untuk mode gelap.
- Sudut membulat (radius 12–16px, ikon aplikasi ~24%), border tipis `--line`, bayangan halus netral.
- Blok kode bergaya terminal gelap (`#18181B`) dengan tombol copy.
- Ikon: lucide-react, stroke tipis, warna `--ink` atau `--primary`.
- Hindari gradient ramai, glassmorphism berlebihan, dan warna di luar palet.
