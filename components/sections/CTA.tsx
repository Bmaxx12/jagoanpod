import Image from "next/image";
import { Button } from "@/components/ui/button";
import { MIN_TOPUP_IDR, REGISTER_URL } from "@/lib/config";
import { formatRupiah } from "@/lib/format";

export default function CTA() {
  return (
    <section aria-labelledby="mulai" className="mx-auto w-full max-w-7xl px-4 pt-14 pb-20">
      <div data-reveal="zoom" className="panel flex flex-col items-center gap-6 text-center sm:flex-row sm:p-8 sm:text-left">
        <Image src="/brand/jagoanpod-app-icon-blue-sm.png" width={192} height={192} alt="" className="bump size-24" />
        <div className="flex-1">
          <h2 id="mulai" className="text-3xl text-balance">Siap jadi jagoan? Mulai dari {formatRupiah(MIN_TOPUP_IDR)}.</h2>
          <p className="mt-2 text-muted-foreground">Daftar, top-up QRIS, langsung gas.</p>
        </div>
        <Button asChild className="h-12 px-5 font-bold"><a href={REGISTER_URL}>Daftar sekarang</a></Button>
      </div>
    </section>
  );
}
