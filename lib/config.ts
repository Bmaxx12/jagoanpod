// TODO: ganti SITE_URL dengan domain asli Jagoanpod setelah domain aktif
export const SITE_URL = "https://jagoanpod.example";
// Alamat dashboard + API yang aktif sekarang.
// TODO: ganti ke https://router.<domain-asli> setelah custom domain dipasang
export const ROUTER_URL = "https://sr-ac2568.jkt11.sumopod.my.id";
export const API_BASE_URL = `${ROUTER_URL}/v1`;   // untuk OpenAI SDK, Cursor
export const ANTHROPIC_BASE_URL = ROUTER_URL;      // untuk Anthropic SDK, Claude Code (tanpa /v1)
export const REGISTER_URL = `${ROUTER_URL}/register`;
export const LOGIN_URL = `${ROUTER_URL}/login`;
export const DASHBOARD_URL = `${ROUTER_URL}/dashboard`;
export const SUPPORT_EMAIL = "jagoanpod@gmail.com"; // TODO: ganti ke support@<domain-asli> kalau sudah ada
export const MIN_TOPUP_IDR = 10000;
export const MAX_TOPUP_IDR = 10000000;
export const MODELS_URL = `${API_BASE_URL}/models`; // daftar model & harga live (publik, tanpa API key)
export const IDR_PER_USD = 18200; // harus sama dengan kurs di pengaturan router; harga live dikirim dalam USD
export const PRICES_UPDATED_AT = "27 Desember 2026"; // tanggal snapshot di data/models.ts
