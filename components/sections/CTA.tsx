import { Button } from "@/components/ui/button";
import { MIN_TOPUP_IDR, REGISTER_URL } from "@/lib/config";
import { formatRupiah } from "@/lib/format";

export default function CTA() {
  return (
    <section aria-labelledby="mulai" className="mx-auto w-full max-w-6xl px-4 pt-14 pb-20">
      <div className="flex flex-col items-center gap-6 rounded-2xl border bg-card p-8 text-center sm:p-12">
        <h2 id="mulai" className="text-3xl text-balance sm:text-4xl">Siap jadi jagoan? Mulai dari {formatRupiah(MIN_TOPUP_IDR)}.</h2>
        <Button asChild className="h-12 px-6 text-base font-semibold"><a href={REGISTER_URL}>Daftar sekarang</a></Button>
      </div>
    </section>
  );
}
