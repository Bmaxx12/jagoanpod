import Link from "next/link";
import CodeBlock from "@/components/CodeBlock";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ANTHROPIC_BASE_URL, API_BASE_URL, MIN_TOPUP_IDR, REGISTER_URL } from "@/lib/config";
import { formatRupiah } from "@/lib/format";

const openaiExample = `curl ${API_BASE_URL}/chat/completions \\
  -H "Authorization: Bearer sk-..." \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "claude-sonnet-5-5",
    "messages": [
      { "role": "user", "content": "Halo!" }
    ]
  }'`;

const anthropicExample = `curl ${ANTHROPIC_BASE_URL}/v1/messages \\
  -H "x-api-key: sk-..." \\
  -H "anthropic-version: 2023-06-01" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "claude-sonnet-5-5",
    "max_tokens": 1024,
    "messages": [
      { "role": "user", "content": "Halo!" }
    ]
  }'`;

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      {/* Aksen lengkungan "swoosh" */}
      <svg aria-hidden viewBox="0 0 600 600" fill="none" className="pointer-events-none absolute -top-24 -right-40 -z-10 hidden size-[560px] text-brand opacity-10 lg:block">
        <path d="M560 40C540 330 380 520 60 560" stroke="currentColor" strokeWidth="70" strokeLinecap="round" />
      </svg>
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-14 md:py-20 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <h1 className="text-4xl leading-tight text-balance sm:text-5xl lg:text-6xl">
            Satu API key, semua model AI.<span aria-hidden className="ml-2 align-super text-2xl text-brand">✦</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg text-muted-foreground">
            Top-up pakai QRIS mulai {formatRupiah(MIN_TOPUP_IDR)}. Langsung pakai di Cursor, Claude Code, atau aplikasi kamu, tanpa kartu kredit.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild className="h-12 px-6 text-base font-semibold"><a href={REGISTER_URL}>Daftar sekarang</a></Button>
            <Button asChild variant="outline" className="h-12 bg-card px-6 text-base font-semibold"><Link href="/panduan/">Lihat panduan</Link></Button>
          </div>
        </div>
        <Tabs defaultValue="openai" className="min-w-0">
          <TabsList aria-label="Format request" className="group-data-horizontal/tabs:h-10">
            <TabsTrigger value="openai" className="px-4 text-muted-foreground">OpenAI</TabsTrigger>
            <TabsTrigger value="anthropic" className="px-4 text-muted-foreground">Anthropic</TabsTrigger>
          </TabsList>
          <TabsContent value="openai"><CodeBlock code={openaiExample} /></TabsContent>
          <TabsContent value="anthropic"><CodeBlock code={anthropicExample} /></TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
