import Link from "next/link";
import { ChevronDown, Menu } from "lucide-react";
import Logo from "@/components/Logo";
import ModelCount from "@/components/ModelCount";
import { Button } from "@/components/ui/button";
import { packages } from "@/data/packages";
import { templates } from "@/data/templates";
import { DASHBOARD_URL, LOGIN_URL, REGISTER_URL } from "@/lib/config";
import MenuDetails from "./MenuDetails";
import ModelSearch from "./ModelSearch";
import ThemeToggle from "./ThemeToggle";

type Item = { href: string; title: string; body: string; tag?: React.ReactNode; strong?: boolean };

// `more` tampil di bawah garis pemisah. Paket dan Template baru muncul kalau datanya sudah ada.
const modelMenu: { items: Item[]; more: Item[] } = {
  items: [
    { href: "/model/", title: "Semua model", body: "Bandingkan kemampuan, context, dan harga semua model.", tag: <ModelCount /> },
    ...(packages.length ? [{ href: "/paket/", title: "Paket", body: "Jatah token sekali bayar buat model pilihan.", tag: `${packages.length} paket`, strong: true }] : []),
  ],
  more: [
    { href: "/harga/#anthropic", title: "Claude", body: "Model dari Anthropic.", tag: <ModelCount provider="Anthropic" /> },
    { href: "/harga/#openai", title: "GPT", body: "Model dari OpenAI, termasuk embedding.", tag: <ModelCount provider="OpenAI" /> },
    { href: "/harga/#google", title: "Gemini", body: "Model dari Google.", tag: <ModelCount provider="Google" /> },
    { href: "/harga/#deepseek", title: "DeepSeek", body: "Model dari DeepSeek.", tag: <ModelCount provider="DeepSeek" /> },
  ],
};

const toolMenu: typeof modelMenu = {
  items: [
    { href: "/docs/#cursor", title: "Cursor", body: "Pasang base URL dan API key di editor Cursor.", tag: "Editor" },
    { href: "/docs/#claude-code", title: "Claude Code", body: "Jalankan Claude Code pakai saldo Jagoanpod.", tag: "Terminal" },
    { href: "/docs/#quickstart", title: "OpenAI SDK", body: "Panggil model dari kode Python atau JavaScript.", tag: "SDK" },
    ...(templates.length ? [{ href: "/integrasi/template/", title: "Template project", body: "Project siap pakai, tinggal isi API key.", tag: `${templates.length} template` }] : []),
  ],
  more: [{ href: "/#integrasi", title: "Semua alat", body: "Contoh setting buat Cline, Continue, n8n, dan lainnya." }],
};

const navItem = "flex cursor-pointer items-center gap-1 rounded-lg px-3 py-2 hover:bg-muted";

function MenuItem({ href, title, body, tag, strong }: Item) {
  return (
    <li>
      <Link href={href} className="block rounded-xl px-3 py-2.5 hover:bg-muted">
        <span className="flex items-center justify-between gap-3">
          <span className="font-bold">{title}</span>
          {tag && (
            <span className={`rounded-full border px-2.5 py-0.5 text-xs font-bold ${strong ? "border-primary bg-primary text-primary-foreground" : "text-muted-foreground"}`}>{tag}</span>
          )}
        </span>
        <span className="mt-0.5 block text-sm font-normal text-muted-foreground">{body}</span>
      </Link>
    </li>
  );
}

function Dropdown({ label, menu }: { label: string; menu: typeof modelMenu }) {
  return (
    <li>
      <MenuDetails className="group relative">
        <summary className={`${navItem} list-none group-open:bg-muted [&::-webkit-details-marker]:hidden`}>
          {label} <ChevronDown className="size-4 transition-transform group-open:rotate-180" aria-hidden />
        </summary>
        <div className="absolute top-full left-0 mt-3 max-h-[calc(100dvh-6rem)] w-[400px] overflow-y-auto rounded-2xl border bg-card p-2 shadow-xl">
          <ul>{menu.items.map((i) => <MenuItem key={i.href} {...i} />)}</ul>
          <ul className="mt-2 border-t pt-2">{menu.more.map((i) => <MenuItem key={i.href} {...i} />)}</ul>
        </div>
      </MenuDetails>
    </li>
  );
}

const mobileLink = "block rounded-lg px-3 py-2.5 hover:bg-muted";
const mobileTitle = "px-3 pt-3 pb-1 text-xs text-muted-foreground";

export default function Navbar() {
  return (
    // Tanpa backdrop-blur: blur di header membuat <dialog> dan dropdown ikut buram di sebagian browser.
    <header className="sticky top-0 z-40 border-b bg-background">
      <nav aria-label="Utama" className="mx-auto flex max-w-7xl items-center gap-2 px-4 py-3">
        <Link href="/" aria-label="Beranda Jagoanpod" className="mr-auto shrink-0 lg:mr-4">
          <Logo />
        </Link>
        <ModelSearch />
        <ul className="hidden items-center text-sm font-semibold lg:flex">
          <Dropdown label="Model" menu={modelMenu} />
          <li><Link href="/harga/" className={navItem}>Harga</Link></li>
          <Dropdown label="Integrasi" menu={toolMenu} />
          <li><Link href="/docs/" className={navItem}>Docs</Link></li>
          <li><a href={DASHBOARD_URL} className={navItem}>Dashboard</a></li>
        </ul>
        <div className="flex items-center gap-2 lg:ml-auto">
          <ThemeToggle />
          <Button asChild variant="ghost" className="hidden h-10 px-4 font-semibold lg:inline-flex">
            <a href={LOGIN_URL}>Masuk</a>
          </Button>
          <Button asChild className="hidden h-10 px-5 font-bold sm:inline-flex">
            <a href={REGISTER_URL}>Daftar</a>
          </Button>
          {/* <details>: menu tetap bisa dibuka walau JS belum jalan. */}
          <MenuDetails className="relative lg:hidden">
            <summary aria-label="Menu" className="flex size-10 cursor-pointer list-none items-center justify-center rounded-lg border hover:border-brand [&::-webkit-details-marker]:hidden">
              <Menu className="size-5" aria-hidden />
            </summary>
            <div className="absolute right-0 mt-3 max-h-[calc(100dvh-6rem)] w-72 overflow-y-auto rounded-2xl border bg-card p-2 text-sm font-semibold shadow-xl">
              <p className={mobileTitle}>Model</p>
              <ul className="grid grid-cols-2">
                {[...modelMenu.items, ...modelMenu.more].map((i) => <li key={i.href}><Link href={i.href} className={mobileLink}>{i.title}</Link></li>)}
              </ul>
              <p className={mobileTitle}>Integrasi</p>
              <ul className="grid grid-cols-2">
                {[...toolMenu.items, ...toolMenu.more].map((i) => <li key={i.href}><Link href={i.href} className={mobileLink}>{i.title}</Link></li>)}
              </ul>
              <ul className="mt-2 border-t pt-2">
                <li><Link href="/harga/" className={mobileLink}>Harga</Link></li>
                <li><Link href="/docs/" className={mobileLink}>Docs</Link></li>
                <li><a href={DASHBOARD_URL} className={mobileLink}>Dashboard</a></li>
                <li><a href={LOGIN_URL} className={mobileLink}>Masuk</a></li>
              </ul>
              <Button asChild className="mt-2 h-11 w-full font-bold"><a href={REGISTER_URL}>Daftar</a></Button>
            </div>
          </MenuDetails>
        </div>
      </nav>
    </header>
  );
}
