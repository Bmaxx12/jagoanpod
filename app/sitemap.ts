import type { MetadataRoute } from "next";
import { packages } from "@/data/packages";
import { templates } from "@/data/templates";
import { SITE_URL } from "@/lib/config";

export const dynamic = "force-static";

// Tambahkan halaman publik baru di sini. Halaman noindex jangan dimasukkan:
// Ketentuan & Privasi menyusul setelah isinya final, Paket & Template otomatis masuk kalau sudah ada isinya.
const paths = ["/", "/model/", "/harga/", "/docs/", ...(packages.length ? ["/paket/"] : []), ...(templates.length ? ["/integrasi/template/"] : [])];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(); // tanggal build
  return paths.map((path) => ({ url: `${SITE_URL}${path}`, lastModified }));
}
