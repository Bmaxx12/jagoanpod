import Link from "next/link";
import Logo from "@/components/Logo";
import { packages } from "@/data/packages";
import { DASHBOARD_URL, SUPPORT_EMAIL } from "@/lib/config";

const columns = [
  { title: "Produk", links: [
    { href: "/", label: "Beranda" },
    { href: "/model/", label: "Model" },
    { href: "/harga/", label: "Harga" },
    ...(packages.length ? [{ href: "/paket/", label: "Paket" }] : []),
    { href: "/#integrasi", label: "Integrasi" },
    { href: DASHBOARD_URL, label: "Dashboard" },
  ] },
  { title: "Docs", links: [
    { href: "/docs/", label: "Mulai cepat" },
    { href: "/docs/#cursor", label: "Cursor" },
    { href: "/docs/#claude-code", label: "Claude Code" },
    { href: "/docs/#error", label: "Kode error" },
  ] },
  { title: "Bantuan", links: [
    { href: `mailto:${SUPPORT_EMAIL}`, label: SUPPORT_EMAIL },
    { href: "/ketentuan/", label: "Ketentuan" },
    { href: "/privasi/", label: "Privasi" },
  ] },
];

export default function Footer() {
  return (
    <footer className="border-t">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-10 px-4 py-12 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div className="col-span-2 lg:col-span-1">
          <Logo />
          <p className="mt-3 text-sm text-muted-foreground">Satu key, semua AI. Bayar QRIS.</p>
          {/* TODO: jadikan link setelah akun sosmed resmi ada */}
          <p className="mt-2 text-sm text-muted-foreground">@jagoanpod</p>
        </div>
        {columns.map((c) => (
          <nav key={c.title} aria-label={c.title}>
            <h2 className="text-sm">{c.title}</h2>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              {c.links.map((l) => (
                <li key={l.label}>
                  {l.href.startsWith("/")
                    ? <Link href={l.href} className="hover:text-primary">{l.label}</Link>
                    : <a href={l.href} className="hover:text-primary">{l.label}</a>}
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <p className="border-t px-4 py-4 text-center text-xs text-muted-foreground">© {new Date().getFullYear()} Jagoanpod</p>
    </footer>
  );
}
