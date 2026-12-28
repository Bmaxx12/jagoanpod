import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { templates } from "@/data/templates";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Template project",
  description: "Template project siap pakai untuk Jagoanpod: ambil kodenya, isi API key, langsung jalan.",
  path: "/integrasi/template/",
  noindex: templates.length === 0,
});

export default function TemplatePage() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-14">
      <h1 className="text-4xl">Template siap pakai</h1>
      <p className="mt-3 max-w-2xl text-lg text-muted-foreground">Ambil kodenya, isi API key Jagoanpod, langsung jalan.</p>

      {templates.length === 0 ? (
        <div className="panel mt-10 flex flex-col items-center py-14 text-center">
          <Image src="/brand/jagoanpod-app-icon-blue-sm.png" width={192} height={192} alt="" className="size-20" />
          <h2 className="mt-6 text-2xl">Template segera hadir</h2>
          <p className="mt-2 max-w-md text-muted-foreground">Kami lagi menyiapkan project yang bisa langsung kamu pakai.</p>
          <Button asChild className="mt-6 h-12 px-6 font-bold"><Link href="/#integrasi">Lihat integrasi lain</Link></Button>
        </div>
      ) : (
        <ul className="mt-10 grid gap-6 md:grid-cols-2">
          {templates.map((t) => (
            <li key={t.slug} id={t.slug} className="panel flex scroll-mt-24 flex-col p-6">
              <h2 className="text-xl">{t.judul}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{t.deskripsi}</p>
              <ul aria-label="Teknologi" className="mt-4 mb-6 flex flex-wrap gap-2">
                {t.teknologi.map((x) => <li key={x} className="rounded-full border px-3 py-1 text-xs font-semibold">{x}</li>)}
              </ul>
              <Button asChild variant="outline" className="mt-auto h-11 self-start bg-card px-5 font-bold">
                <a href={t.repoUrl} target="_blank" rel="noopener noreferrer">
                  Lihat di GitHub<span className="sr-only">: {t.judul} (buka tab baru)</span>
                </a>
              </Button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
