export const SITE_URL = "https://jagoanpod.id";
// Alamat dashboard + API yang aktif sekarang.
export const ROUTER_URL = "https://router.jagoanpod.id";
export const API_BASE_URL = `${ROUTER_URL}/v1`; // untuk OpenAI SDK, Cursor
export const ANTHROPIC_BASE_URL = ROUTER_URL; // untuk Anthropic SDK, Claude Code (tanpa /v1)
export const REGISTER_URL = `${ROUTER_URL}/register`;
export const LOGIN_URL = `${ROUTER_URL}/login`;
export const DASHBOARD_URL = `${ROUTER_URL}/dashboard`;
export const PACKAGES_URL = `${ROUTER_URL}/packages`; // halaman beli paket token
export const SUPPORT_EMAIL = "jagoanpod@gmail.com"; // TODO: ganti ke support@<domain-asli> kalau sudah ada
export const SUPPORT_WHATSAPP = ""; // TODO: isi nomor WA format 628xxxxxxxxxx (tanpa + dan 0 di depan). Kosong = tombol tidak tampil di website live
export const MIN_TOPUP_IDR = 10000;
export const MAX_TOPUP_IDR = 10000000;
export const MODELS_URL = `${API_BASE_URL}/models`; // daftar model & harga live (publik, tanpa API key)
export const ROUTER_MODELS_URL = `${ROUTER_URL}/api/models`; // label diskon, hanya bisa diambil saat build
export const IDR_PER_USD = 18200; // harus sama dengan kurs di pengaturan router; harga live dikirim dalam USD
export const PRICES_UPDATED_AT = "27 Desember 2026"; // tanggal snapshot di data/models.ts
