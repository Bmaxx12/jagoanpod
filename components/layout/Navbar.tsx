import Link from "next/link";
import { Menu } from "lucide-react";
import Logo from "@/components/Logo";
import { Button } from "@/components/ui/button";
import { LOGIN_URL, REGISTER_URL } from "@/lib/config";
import MenuDetails from "./MenuDetails";
import ThemeToggle from "./ThemeToggle";

const links = [
  { href: "/#integrasi", label: "Integrasi" },
  { href: "/harga/", label: "Harga" },
  { href: "/panduan/", label: "Panduan" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur">
      <nav aria-label="Utama" className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3">
        <Link href="/" aria-label="Beranda Jagoanpod" className="shrink-0">
          <Logo />
        </Link>
        <ul className="ml-6 hidden items-center gap-6 text-sm font-semibold md:flex">
          {links.map((l) => (
            <li key={l.href}><Link href={l.href} className="hover:text-primary">{l.label}</Link></li>
          ))}
        </ul>
        <div className="ml-auto flex items-center gap-2">
          <ThemeToggle />
          <Button asChild variant="ghost" className="hidden h-10 px-4 font-semibold md:inline-flex">
            <a href={LOGIN_URL}>Masuk</a>
          </Button>
          <Button asChild className="hidden h-10 px-4 font-semibold md:inline-flex">
            <a href={REGISTER_URL}>Daftar</a>
          </Button>
          {/* <details>: menu tetap bisa dibuka walau JS belum jalan. */}
          <MenuDetails className="relative md:hidden">
            <summary aria-label="Menu" className="flex size-10 cursor-pointer list-none items-center justify-center rounded-lg hover:bg-muted [&::-webkit-details-marker]:hidden">
              <Menu className="size-5" aria-hidden />
            </summary>
            <div className="absolute right-0 mt-2 w-60 rounded-2xl border bg-card p-3 text-sm font-semibold shadow-lg">
              <ul>
                {links.map((l) => (
                  <li key={l.href}><Link href={l.href} className="block rounded-lg px-3 py-2.5 hover:bg-muted">{l.label}</Link></li>
                ))}
                <li><a href={LOGIN_URL} className="block rounded-lg px-3 py-2.5 hover:bg-muted">Masuk</a></li>
              </ul>
              <Button asChild className="mt-2 h-10 w-full font-semibold">
                <a href={REGISTER_URL}>Daftar</a>
              </Button>
            </div>
          </MenuDetails>
        </div>
      </nav>
    </header>
  );
}
