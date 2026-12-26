import Link from "next/link";
import PriceTable from "@/components/PriceTable";
import { models } from "@/data/models";
import { PRICES_UPDATED_AT } from "@/lib/config";

export default function Pricing() {
  return (
    <section aria-labelledby="harga" className="mx-auto w-full max-w-7xl px-4 py-14">
      <h2 id="harga" className="scroll-mt-24 text-3xl">Harga</h2>
      <p className="mt-2 text-muted-foreground">Bayar per token yang kamu pakai. Ini beberapa model pilihan.</p>
      <div className="mt-8"><PriceTable models={models.filter((m) => m.popular)} /></div>
      <p className="mt-3 text-sm text-muted-foreground">
        Harga dalam Rupiah per 1 juta token, per {PRICES_UPDATED_AT}. Harga bisa berubah.
      </p>
      <Link href="/harga/" className="mt-6 inline-block font-bold text-primary hover:underline">Lihat semua harga →</Link>
    </section>
  );
}
