import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Panduan",
  description: "Panduan langkah demi langkah pakai Jagoanpod di Cursor, Claude Code, dan OpenAI SDK.",
};

const guides = [
  { href: "/panduan/cursor/", title: "Cursor", body: "Pakai model AI dari Jagoanpod langsung di editor Cursor." },
  { href: "/panduan/claude-code/", title: "Claude Code", body: "Jalankan Claude Code pakai saldo Jagoanpod di macOS, Linux, atau Windows." },
  { href: "/panduan/openai-sdk/", title: "OpenAI SDK", body: "Panggil model AI dari kode Python atau JavaScript kamu." },
];

export default function PanduanPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-14">
      <h1 className="text-4xl">Panduan</h1>
      <p className="mt-3 text-lg text-muted-foreground">Pilih alat yang kamu pakai, lalu ikuti langkahnya satu per satu.</p>
      <ul className="mt-10 grid gap-4 md:grid-cols-3">
        {guides.map((g) => (
          <li key={g.href}>
            <Link href={g.href} className="flex h-full flex-col rounded-2xl border bg-card p-6 hover:border-brand">
              <h2 className="text-2xl">{g.title}</h2>
              <p className="mt-2 flex-1 text-muted-foreground">{g.body}</p>
              <span className="mt-4 font-bold text-primary">Baca panduan →</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
