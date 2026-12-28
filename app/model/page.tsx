import Link from "next/link";
import ModelGrid from "@/components/ModelGrid";
import PriceDate from "@/components/PriceDate";
import { getDiscounts } from "@/lib/discounts";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Model",
  description: "Semua model AI di Jagoanpod: Claude, GPT, Gemini, dan DeepSeek, lengkap dengan kemampuan, context, dan harga Rupiah.",
  path: "/model/",
});

export default async function ModelPage() {
  const discounts = await getDiscounts();
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-14">
      <h1 className="text-4xl sm:text-5xl">Pilih model yang cocok</h1>
      <p className="mt-3 mb-8 max-w-2xl text-lg text-muted-foreground">Semua model ini bisa dipakai dengan satu API key. Bandingkan kemampuan dan harganya di sini.</p>
      <ModelGrid discounts={discounts} />
      <p className="mt-6 text-sm text-muted-foreground">
        Harga per <PriceDate />. Tanda &gt;100K berarti tarif untuk prompt di atas 100 ribu token.{" "}
        <Link href="/harga/" className="font-bold text-primary hover:underline">Lihat dalam bentuk tabel →</Link>
      </p>
      <p className="mt-3 text-xs text-muted-foreground">Nama dan logo model adalah milik pemiliknya masing-masing. Jagoanpod bukan partner resminya.</p>
    </div>
  );
}
