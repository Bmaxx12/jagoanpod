import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { packages, PACKAGES_UPDATED_AT } from "@/data/packages";
import { PACKAGES_URL, REGISTER_URL } from "@/lib/config";
import { formatRupiah } from "@/lib/format";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Paket",
  description: "Paket token Jagoanpod: sekali bayar dalam Rupiah, dapat jatah token untuk model AI pilihan dengan masa aktif yang jelas.",
  path: "/paket/",
  noindex: packages.length === 0,
});

const formatTokens = (n: number) => `${(n / 1e6).toLocaleString("id-ID", { maximumFractionDigits: 2 })} juta token`;

export default function PaketPage() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-14">
      <h1 className="text-4xl">Paket token</h1>
      <p className="mt-3 max-w-2xl text-lg text-muted-foreground">Sekali bayar, langsung dapat jatah token untuk model tertentu. Tanpa langganan.</p>

      {packages.length === 0 ? (
        <div className="panel mt-10 flex flex-col items-center py-14 text-center">
          <Image src="/brand/jagoanpod-app-icon-blue-sm.png" width={192} height={192} alt="" className="size-20" />
          <h2 className="mt-6 text-2xl">Belum ada paket yang dijual</h2>
          <p className="mt-2 max-w-md text-muted-foreground">Kamu tetap bisa top-up saldo dan bayar sesuai pemakaian.</p>
          <Button asChild className="mt-6 h-12 px-6 font-bold"><Link href="/harga/">Lihat harga</Link></Button>
        </div>
      ) : (
        <>
          <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {packages.map((p) => (
              <li key={p.id} id={p.id} className="panel flex scroll-mt-24 flex-col p-6">
                <h2 className="text-xl">{p.name}</h2>
                <p className="mt-2 text-sm text-muted-foreground">{p.description}</p>
                <p className="mt-5 font-mono text-3xl font-bold">{formatRupiah(p.priceIdr)}</p>
                <ul className="mt-5 mb-6 space-y-2.5 text-sm">
                  {[
                    `${formatTokens(p.tokens)} (input + output)`,
                    `Aktif ${p.validDays} hari`,
                    p.maxPerUser ? `Maksimal ${p.maxPerUser}x beli per akun` : "Bisa dibeli berkali-kali",
                  ].map((t) => (
                    <li key={t} className="flex gap-2.5"><Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />{t}</li>
                  ))}
                </ul>
                <p className="text-xs text-muted-foreground">Berlaku untuk model</p>
                <ul className="mt-2 mb-6 flex flex-wrap gap-2">
                  {p.models.map((m) => <li key={m} className="rounded-full border px-3 py-1 font-mono text-xs break-all">{m}</li>)}
                </ul>
                <Button asChild className="mt-auto h-11 w-full font-bold"><a href={PACKAGES_URL}>Beli paket<span className="sr-only"> {p.name}</span></a></Button>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-muted-foreground">Paket per {PACKAGES_UPDATED_AT}. Harga dan ketersediaan terbaru selalu ada di dashboard.</p>
        </>
      )}

      {packages.length > 0 && <section aria-labelledby="cara-beli" className="mt-14 max-w-2xl">
        <h2 id="cara-beli" className="text-2xl">Cara beli</h2>
        <ol className="mt-4 list-decimal space-y-2 pl-5">
          <li><a href={REGISTER_URL} className="font-bold text-primary underline underline-offset-4">Daftar akun</a> atau masuk ke dashboard.</li>
          <li>Buka <a href={PACKAGES_URL} className="font-bold text-primary underline underline-offset-4">halaman paket di dashboard</a>, lalu pilih paketnya.</li>
          <li>Bayar pakai saldo atau QRIS.</li>
        </ol>
        <p className="mt-5 text-sm text-muted-foreground">
          Mau pakai model lain? Top-up saldo aja dan bayar sesuai pemakaian. <Link href="/harga/" className="font-bold text-primary underline underline-offset-4">Lihat harga model</Link>
        </p>
      </section>}
    </div>
  );
}
