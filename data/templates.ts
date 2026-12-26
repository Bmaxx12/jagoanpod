export type Template = {
  slug: string;
  judul: string;
  deskripsi: string;
  teknologi: string[]; // mis. ["Next.js", "TypeScript"]
  repoUrl: string;     // link repo GitHub
};

// Isi hanya dengan template yang repo-nya sudah ada. Selama kosong, halamannya menampilkan "Template segera hadir".
export const templates: Template[] = [];
