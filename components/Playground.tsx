"use client";

import { useState } from "react";
import CodeBlock from "./CodeBlock";
import { models } from "@/data/models";
import { ANTHROPIC_BASE_URL, API_BASE_URL, PRICES_UPDATED_AT } from "@/lib/config";
import { formatRupiah } from "@/lib/format";

const formats = {
  OpenAI: { path: "/v1/chat/completions", code: (m: string) => `curl ${API_BASE_URL}/chat/completions \\
  -H "Authorization: Bearer sk-..." \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "${m}",
    "messages": [{"role": "user", "content": "Halo!"}]
  }'` },
  Anthropic: { path: "/v1/messages", code: (m: string) => `curl ${ANTHROPIC_BASE_URL}/v1/messages \\
  -H "x-api-key: sk-..." \\
  -H "anthropic-version: 2023-06-01" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "${m}",
    "max_tokens": 1024,
    "messages": [{"role": "user", "content": "Halo!"}]
  }'` },
};
type Format = keyof typeof formats;

const picks = models.filter((m) => m.popular);
const pill = "shrink-0 rounded-full border px-2 py-1 sm:px-3";
const line = <span className="h-px min-w-2 flex-1 border-t border-dashed border-muted-foreground" />;

/** Hero: pilih format & model, contoh kode ikut berubah. Tidak mengirim request. */
export default function Playground() {
  const [format, setFormat] = useState<Format>("OpenAI");
  const [model, setModel] = useState(picks[0]);

  return (
    <div className="rounded-2xl border bg-card shadow-sm">
      <div className="flex items-center justify-between gap-4 border-b px-5">
        <div role="group" aria-label="Format API" className="flex gap-5">
          {(Object.keys(formats) as Format[]).map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={f === format}
              onClick={() => setFormat(f)}
              className={`-mb-px border-b-2 py-3.5 text-sm font-bold ${f === format ? "border-primary" : "border-transparent text-muted-foreground hover:text-foreground"}`}
            >
              {f}
            </button>
          ))}
        </div>
        <span className="hidden font-mono text-xs text-muted-foreground sm:block">POST {formats[format].path}</span>
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <div aria-hidden className="flex items-center gap-1.5 text-[11px] font-bold sm:gap-2 sm:text-xs">
          <span className={pill}>Aplikasi kamu</span>
          {line}
          <span className={`${pill} border-primary bg-primary text-primary-foreground`}>Jagoanpod</span>
          {line}
          <span className={pill}>{model.provider}</span>
        </div>

        <div role="group" aria-label="Pilih model" className="flex flex-wrap gap-2">
          {picks.map((m) => (
            <button
              key={m.id}
              type="button"
              aria-pressed={m.id === model.id}
              onClick={() => setModel(m)}
              className={`rounded-full border px-3 py-1.5 font-mono text-xs ${m.id === model.id ? "border-primary bg-primary text-primary-foreground" : "hover:border-brand"}`}
            >
              {m.id}
            </button>
          ))}
        </div>

        <CodeBlock code={formats[format].code(model.id)} label={format} />

        <p className="font-mono text-xs leading-relaxed text-muted-foreground">
          {model.name} · Input {formatRupiah(model.inputIdrPer1M)}
          {model.outputIdrPer1M !== null && ` · Output ${formatRupiah(model.outputIdrPer1M)}`} / 1 jt token (per {PRICES_UPDATED_AT})
        </p>
      </div>
    </div>
  );
}
