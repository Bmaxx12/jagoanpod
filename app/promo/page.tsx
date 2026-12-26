import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { visiblePromos } from "@/data/promos";
import { REGISTER_URL } from "@/lib/config";

export const metadata: Metadata = {
  title: "Promo",
  description: "Promo Jagoanpod yang lagi aktif: bonus saldo dan diskon model untuk API AI bayar QRIS.",
};

export default function PromoPage() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-14">
      <h1 className="text-4xl">Promo</h1>
      <p className="mt-3 max-w-2xl text-lg text-muted-foreground">Bonus saldo dan diskon model yang lagi aktif. Cek syaratnya sebelum klaim, ya.</p>

      {visiblePromos.some((p) => p.example) && (
        <p role="note" className="mt-6 rounded-xl border border-brand/40 bg-brand/10 px-4 py-3 text-sm font-semibold">
          Mode dev: kartu bertanda &ldquo;Contoh&rdquo; tidak tampil di website live. Isi promo asli di data/promos.ts.
        </p>
      )}

      {visiblePromos.length === 0 ? (
        <div className="panel mt-10 flex flex-col items-center py-14 text-center">
          <Image src="/brand/jagoanpod-app-icon-blue.png" width={512} height={512} alt="" className="size-20" />
          <h2 className="mt-6 text-2xl">Belum ada promo aktif</h2>
          <p className="mt-2 max-w-md text-muted-foreground">Promo baru bakal diumumkan di halaman ini. Sambil nunggu, cek harga modelnya dulu.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button asChild className="h-12 px-6 font-bold"><Link href="/harga/">Lihat harga</Link></Button>
            <Button asChild variant="outline" className="h-12 bg-card px-6 font-bold"><a href={REGISTER_URL}>Daftar sekarang</a></Button>
          </div>
        </div>
      ) : (
        <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visiblePromos.map((p) => (
            <li key={p.id} id={p.id} className="panel flex scroll-mt-24 flex-col overflow-hidden p-0">
              <div className="relative flex h-36 flex-col justify-center overflow-hidden bg-primary px-5 text-primary-foreground">
                <span aria-hidden className="absolute -right-2 -bottom-12 text-[10rem] leading-none opacity-20">✦</span>
                <p className="text-2xl leading-tight font-extrabold">{p.badge}</p>
                {p.until && <p className="mt-2 text-sm font-semibold">s/d {p.until}</p>}
                {p.example && <span className="absolute top-3 right-3 rounded-full bg-card px-2.5 py-0.5 text-xs font-bold text-foreground">Contoh</span>}
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h2 className="text-lg">{p.title}</h2>
                <p className="mt-2 text-sm text-muted-foreground">{p.summary}</p>
                <details className="group mt-4 mb-5 text-sm">
                  <summary className="flex cursor-pointer list-none items-center gap-1 font-bold text-primary [&::-webkit-details-marker]:hidden">
                    Syarat & cara klaim <ChevronDown className="size-4 transition-transform group-open:rotate-180" aria-hidden />
                  </summary>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-muted-foreground">
                    {p.terms.map((t) => <li key={t}>{t}</li>)}
                  </ul>
                </details>
                <Button asChild className="mt-auto h-11 self-start px-5 font-bold"><a href={p.cta.href}>{p.cta.label}</a></Button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
