import Image from "next/image";
import Link from "next/link";
import Playground from "@/components/Playground";
import { Button } from "@/components/ui/button";
import { MIN_TOPUP_IDR, REGISTER_URL } from "@/lib/config";
import { formatRupiah } from "@/lib/format";

const chip = "absolute rounded-xl border bg-card px-3 py-2 text-xs font-bold shadow-md sm:px-4 sm:text-sm";

/** Ikon Jagoanpod dengan orbit "swoosh" dan nama model di sekelilingnya. */
function HeroVisual() {
  return (
    <div aria-hidden className="relative mx-auto aspect-[1.15] w-full max-w-[300px] md:max-w-[420px]">
      <svg viewBox="0 0 460 400" fill="none" className="absolute inset-0 size-full text-brand">
        <ellipse cx="230" cy="200" rx="215" ry="95" transform="rotate(-24 230 200)" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeDasharray="420 70 380 140" />
      </svg>
      <Image src="/brand/jagoanpod-app-icon-blue.png" width={512} height={512} alt="" loading="eager" className="absolute top-1/2 left-1/2 w-[46%] -translate-1/2 -rotate-6 drop-shadow-xl" />
      <span className={`${chip} top-[10%] left-[8%] -rotate-3`}>Claude</span>
      <span className={`${chip} top-[4%] right-[20%] rotate-3`}>GPT</span>
      <span className={`${chip} right-[2%] bottom-[24%] rotate-2`}>Gemini</span>
      <span className={`${chip} bottom-[5%] left-[24%] -rotate-2`}>DeepSeek</span>
      <span className="absolute bottom-[26%] left-[3%] text-3xl text-brand">✦</span>
      <span className="absolute top-[24%] right-[4%] text-xl text-brand">✦</span>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 pt-12 pb-14 md:pt-16">
      <div className="grid items-center gap-10 md:grid-cols-[1.3fr_1fr]">
        <div>
          <p className="mb-4 text-xs font-bold tracking-widest text-primary uppercase"><span aria-hidden>✦ </span>Kompatibel OpenAI & Anthropic</p>
          <h1 className="text-4xl leading-tight sm:text-5xl lg:text-6xl lg:leading-[1.15]">Satu API key, semua model AI.</h1>
          <p className="mt-5 max-w-xl text-lg text-muted-foreground">
            Top-up pakai QRIS mulai {formatRupiah(MIN_TOPUP_IDR)}. Langsung pakai di Cursor, Claude Code, atau aplikasi kamu, tanpa kartu kredit.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild className="h-12 px-5 font-bold"><a href={REGISTER_URL}>Daftar sekarang</a></Button>
            <Button asChild variant="outline" className="h-12 bg-card px-5 font-bold"><Link href="/panduan/">Lihat panduan</Link></Button>
          </div>
        </div>
        <HeroVisual />
      </div>
      <div className="mt-12"><Playground /></div>
    </section>
  );
}
