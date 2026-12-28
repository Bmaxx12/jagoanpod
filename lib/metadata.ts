import type { Metadata } from "next";

const siteName = "Jagoanpod";

/** openGraph tidak digabung per field antar halaman oleh Next.js, jadi tiap halaman harus mengisi semuanya. */
export const openGraph = (title: string, description: string, path?: string): Metadata["openGraph"] => ({
  title,
  description,
  url: path,
  siteName,
  locale: "id_ID",
  type: "website",
  images: [{ url: "/og.png", width: 1200, height: 630, alt: "Jagoanpod — Satu key, semua AI. Bayar QRIS." }],
});

/** Metadata satu halaman: title, description, canonical, dan preview link. `path` diawali dan diakhiri "/". */
export const pageMetadata = ({ title, description, path, noindex }: { title: string; description: string; path: string; noindex?: boolean }): Metadata => ({
  title,
  description,
  alternates: { canonical: path },
  openGraph: openGraph(`${title} — ${siteName}`, description, path),
  ...(noindex && { robots: { index: false } }),
});
