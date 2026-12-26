# TASKS — Landing Jagoanpod v1

Kerjakan berurutan. Setelah tiap fase: `npm run build` + `npm run lint` harus lolos, centang tugasnya, lalu commit.

## Fase 1 — Setup
- [x] 1. Buat project Next.js (TypeScript, Tailwind, App Router, ESLint) di root repo ini, tanpa menghapus `CLAUDE.md`, `docs/`, `public/brand/`, `app-icons/`
- [x] 2. Set `next.config.ts` untuk static export (lihat CLAUDE.md), pastikan `npm run build` menghasilkan `out/`
- [x] 3. Install & init shadcn/ui; tambah: button, card, accordion, badge, tabs, input
- [x] 4. Install lucide-react
- [x] 5. Buat `lib/config.ts` (persis seperti CLAUDE.md) dan `lib/format.ts` (format Rupiah)
- [x] 6. Pasang font dan warna dari `docs/BRAND.md` sebagai CSS variables + tema Tailwind, termasuk dark mode
- [x] 7. Salin isi `app-icons/` ke `app/`

## Fase 2 — Layout
- [x] 8. `Logo.tsx` (versi light/dark otomatis)
- [x] 9. `Navbar`: logo, link (Harga, Panduan), tombol Masuk (`LOGIN_URL`), tombol Daftar (`REGISTER_URL`), toggle tema, menu mobile
- [x] 10. `Footer` sesuai PRD 4.1 poin 8
- [x] 11. `layout.tsx`: metadata default, skip link, Navbar, Footer, slot analytics (komentar)

## Fase 3 — Landing
- [x] 12. `data/models.ts` (persis dari PRD bagian 5) dan `data/faq.ts`
- [x] 13. `CodeBlock` dengan tombol copy
- [x] 14. Hero (dengan tabs contoh request OpenAI / Anthropic)
- [x] 15. Cara kerja
- [x] 16. Kenapa Jagoanpod
- [x] 17. Harga ringkas
- [x] 18. Integrasi
- [x] 19. FAQ
- [x] 20. CTA penutup
- [x] 21. Rakit di `app/page.tsx`, cek tampilan di 360px, 768px, 1280px, light & dark

## Fase 4 — Halaman lain
- [x] 22. `/harga` (tabel lengkap + pencarian client-side + cara bayar)
- [x] 23. `/panduan` (index)
- [x] 24. `/panduan/cursor`
- [x] 25. `/panduan/claude-code`
- [x] 26. `/panduan/openai-sdk`
- [x] 27. `/ketentuan` dan `/privasi` (draf + banner)
- [x] 28. `not-found.tsx`

## Fase 5 — SEO & rilis
- [ ] 29. `metadata` per halaman + `og.png`
- [ ] 30. `sitemap.ts` dan `robots.ts` (kompatibel static export)
- [ ] 31. Audit aksesibilitas & Lighthouse mobile (target ≥ 90)
- [ ] 32. Cek ulang: tidak ada review/statistik/partner palsu, tidak menyebut SumoRouter/Sumopod, semua URL dari `lib/config.ts`
- [ ] 33. `npm run build`, uji `out/` secara lokal (`npx serve out`), cek semua link daftar/masuk membuka dashboard
- [ ] 34. Tulis `README.md`: cara dev, build, dan upload isi `out/` ke folder addon domain di cPanel

## Nanti (setelah domain & custom domain aktif)
- [x] Ganti `SITE_URL` dan `ROUTER_URL` di `lib/config.ts`
- [ ] Isi `SUPPORT_WHATSAPP` di `lib/config.ts` supaya tombol WhatsApp tampil di website live
- [ ] Ganti `SUPPORT_EMAIL` di `lib/config.ts` kalau email domain sudah ada
- [ ] Ubah `IDR_PER_USD` di `lib/config.ts` kalau kurs di router berubah (harga dan model lain sudah ikut otomatis)
- [ ] Sesekali perbarui cadangan `data/models.ts` + `PRICES_UPDATED_AT`; model baru perlu entri di sini supaya punya nama rapi / tampil sebagai populer
- [ ] Label diskon live: isi `CORS_ORIGIN` di router dengan domain landing page
- [ ] Verifikasi langkah Docs untuk Cursor, Claude Code, Cline, dan Continue
- [ ] Konfirmasi jawaban FAQ bertanda DRAF
- [ ] Halaman SEO kata kunci
