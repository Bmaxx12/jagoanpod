export type TokenPackage = {
  id: string;
  name: string;
  description: string;
  priceIdr: number;
  tokens: number; // input + output
  models: string[]; // nama API
  validDays: number;
  maxPerUser: number | null; // null = tanpa batas
};

// Salinan paket yang AKTIF dijual di router (menu Token Packages). Router tidak menyediakan data ini
// untuk publik, jadi samakan manual lalu build ulang tiap ada paket yang diubah, diaktifkan, atau dimatikan.
export const PACKAGES_UPDATED_AT = "27 Desember 2026";

// Kosong = halaman Paket menampilkan "Belum ada paket yang dijual".
export const packages: TokenPackage[] = [];
