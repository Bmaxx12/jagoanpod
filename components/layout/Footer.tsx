import Link from "next/link";
import Logo from "@/components/Logo";
import { SUPPORT_EMAIL } from "@/lib/config";

const links = [
  { href: "/harga/", label: "Harga" },
  { href: "/panduan/", label: "Panduan" },
  { href: "/ketentuan/", label: "Ketentuan" },
  { href: "/privasi/", label: "Privasi" },
];

export default function Footer() {
  return (
    <footer className="border-t bg-card">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-12 md:flex-row md:justify-between">
        <div>
          <Logo />
          <p className="mt-3 text-sm text-muted-foreground">Satu key, semua AI. Bayar QRIS.</p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold">
            {links.map((l) => (
              <li key={l.href}><Link href={l.href} className="hover:text-primary">{l.label}</Link></li>
            ))}
          </ul>
        </nav>
        <div className="space-y-2 text-sm text-muted-foreground">
          <p><a href={`mailto:${SUPPORT_EMAIL}`} className="hover:text-primary">{SUPPORT_EMAIL}</a></p>
          {/* TODO: jadikan link setelah akun sosmed resmi ada */}
          <p>@jagoanpod</p>
        </div>
      </div>
      <p className="border-t px-4 py-4 text-center text-xs text-muted-foreground">© {new Date().getFullYear()} Jagoanpod</p>
    </footer>
  );
}
