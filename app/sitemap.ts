import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/config";

export const dynamic = "force-static";

// Tambahkan halaman publik baru di sini.
const paths = ["/", "/model/", "/harga/", "/paket/", "/docs/", "/integrasi/template/", "/ketentuan/", "/privasi/"];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(); // tanggal build
  return paths.map((path) => ({ url: `${SITE_URL}${path}`, lastModified }));
}
