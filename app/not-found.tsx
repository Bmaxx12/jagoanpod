import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = { title: "Halaman nggak ketemu" };

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-1 flex-col items-center justify-center px-4 py-20 text-center">
      <Image src="/brand/jagoanpod-icon.png" width={214} height={211} alt="" className="h-24 w-auto dark:hidden" />
      <Image src="/brand/jagoanpod-icon-light.png" width={214} height={211} alt="" className="hidden h-24 w-auto dark:block" />
      <h1 className="mt-8 text-4xl text-balance">Halaman ini nggak ketemu</h1>
      <p className="mt-3 text-muted-foreground">Mungkin link-nya salah atau halamannya sudah pindah.</p>
      <Button asChild className="mt-8 h-12 px-6 text-base font-semibold"><Link href="/">Kembali ke beranda</Link></Button>
    </div>
  );
}
