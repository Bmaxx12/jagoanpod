import PriceCatalog from "@/components/PriceCatalog";
import PriceDate from "@/components/PriceDate";
import { Button } from "@/components/ui/button";
import { MIN_TOPUP_IDR, REGISTER_URL } from "@/lib/config";
import { formatRupiah } from "@/lib/format";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Harga",
  description: "Harga semua model AI di Jagoanpod dalam Rupiah per 1 juta token. Prabayar pakai QRIS, tanpa langganan.",
  path: "/harga/",
});

const payment = [
  { title: "Bayar pakai QRIS", body: `Dari m-banking atau e-wallet, minimal ${formatRupiah(MIN_TOPUP_IDR)}.` },
  { title: "Saldo dalam Rupiah", body: "Tiap request memotong saldo sesuai harga model yang kamu pakai." },
  { title: "Tanpa langganan", body: "Nggak ada biaya bulanan. Top-up lagi kalau saldo habis." },
];

export default function HargaPage() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-14">
      <h1 className="text-4xl">Harga</h1>
      <p className="mt-3 max-w-2xl text-lg text-muted-foreground">Bayar per token yang kamu pakai. Semua harga dalam Rupiah.</p>

      <section aria-labelledby="semua-model" className="mt-10">
        <h2 id="semua-model" className="mb-4 text-2xl">Semua model</h2>
        <PriceCatalog />
        <p className="mt-3 text-sm text-muted-foreground">Harga per <PriceDate />. Harga terbaru selalu ada di dashboard. Tanda &gt;100K berarti tarif untuk prompt di atas 100 ribu token.</p>
        <p className="mt-2 text-sm text-muted-foreground">Baca dan tulis cache cuma berlaku kalau request kamu memakai prompt caching, misalnya di Claude Code.</p>
      </section>

      <section aria-labelledby="cara-bayar" className="mt-14">
        <h2 id="cara-bayar" className="text-2xl">Cara bayar</h2>
        <ul className="mt-4 grid gap-4 md:grid-cols-3">
          {payment.map((p) => (
            <li key={p.title}>
              <div className="panel h-full">
                <h3 className="text-lg">{p.title}</h3>
                <p className="mt-2 text-muted-foreground">{p.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <Button asChild className="mt-10 h-12 px-6 text-base font-semibold"><a href={REGISTER_URL}>Daftar sekarang</a></Button>
    </div>
  );
}
