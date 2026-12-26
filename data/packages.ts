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

export const packages: TokenPackage[] = [
  {
    id: "cicip-deepseek",
    name: "Cicip DeepSeek 1,8 Juta Token",
    description: "Buat coba pertama kali. Cocok untuk chat dan tugas ringan.",
    priceIdr: 10000,
    tokens: 1_800_000,
    models: ["deepseek-v4.1-flash-1017"],
    validDays: 7,
    maxPerUser: 1,
  },
];
