import type { Metadata } from "next";
import PriceCatalog from "@/components/PriceCatalog";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { MIN_TOPUP_IDR, PRICES_UPDATED_AT, REGISTER_URL } from "@/lib/config";
import { formatRupiah } from "@/lib/format";

export const metadata: Metadata = {
  title: "Harga",
  description: "Harga semua model AI di Jagoanpod dalam Rupiah per 1 juta token. Prabayar pakai QRIS, tanpa langganan.",
};

const payment = [
  { title: "Bayar pakai QRIS", body: `Dari m-banking atau e-wallet, minimal ${formatRupiah(MIN_TOPUP_IDR)}.` },
  { title: "Saldo dalam Rupiah", body: "Tiap request memotong saldo sesuai harga model yang kamu pakai." },
  { title: "Tanpa langganan", body: "Nggak ada biaya bulanan. Top-up lagi kalau saldo habis." },
];

export default function HargaPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-14">
      <h1 className="text-4xl">Harga</h1>
      <p className="mt-3 max-w-2xl text-lg text-muted-foreground">Bayar per token yang kamu pakai. Semua harga dalam Rupiah.</p>

      <section aria-labelledby="semua-model" className="mt-10">
        <h2 id="semua-model" className="mb-4 text-2xl">Semua model</h2>
        <PriceCatalog />
        <p className="mt-3 text-sm text-muted-foreground">Harga per {PRICES_UPDATED_AT}. Harga terbaru selalu ada di dashboard.</p>
      </section>

      <section aria-labelledby="cara-bayar" className="mt-14">
        <h2 id="cara-bayar" className="text-2xl">Cara bayar</h2>
        <ul className="mt-4 grid gap-4 md:grid-cols-3">
          {payment.map((p) => (
            <li key={p.title}>
              <Card className="h-full gap-0 rounded-2xl p-6 text-base">
                <h3 className="text-lg">{p.title}</h3>
                <p className="mt-2 text-muted-foreground">{p.body}</p>
              </Card>
            </li>
          ))}
        </ul>
      </section>

      <Button asChild className="mt-10 h-12 px-6 text-base font-semibold"><a href={REGISTER_URL}>Daftar sekarang</a></Button>
    </div>
  );
}
