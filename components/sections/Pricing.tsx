import Link from "next/link";
import PriceDate from "@/components/PriceDate";
import PriceTable from "@/components/PriceTable";

export default function Pricing() {
  return (
    <section aria-labelledby="harga" className="mx-auto w-full max-w-7xl px-4 py-14">
      <h2 data-reveal="left" id="harga" className="scroll-mt-24 text-3xl">Harga</h2>
      <p data-reveal="left" className="mt-2 text-muted-foreground">Bayar per token yang kamu pakai. Ini beberapa model pilihan.</p>
      <div data-reveal="up" className="mt-8"><PriceTable /></div>
      <p className="mt-3 text-sm text-muted-foreground">
        Harga dalam Rupiah per 1 juta token, per <PriceDate />. Harga bisa berubah. Tanda &gt;100K berarti tarif untuk prompt di atas 100 ribu token.
      </p>
      <Link href="/harga/" className="mt-6 inline-block font-bold text-primary hover:underline">Lihat semua harga →</Link>
    </section>
  );
}
