"use client";

import { useState } from "react";
import CodeBlock from "./CodeBlock";
import PriceDate from "./PriceDate";
import { useModels } from "@/hooks/useModels";
import { ANTHROPIC_BASE_URL, API_BASE_URL } from "@/lib/config";
import { formatRupiah } from "@/lib/format";

const formats = {
  OpenAI: { path: "/v1/chat/completions", code: (m: string) => `curl ${API_BASE_URL}/chat/completions \\
  -H "Authorization: Bearer $JAGOANPOD_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "${m}",
    "messages": [{"role": "user", "content": "Halo!"}]
  }'` },
  Anthropic: { path: "/v1/messages", code: (m: string) => `curl ${ANTHROPIC_BASE_URL}/v1/messages \\
  -H "x-api-key: $JAGOANPOD_API_KEY" \\
  -H "anthropic-version: 2023-06-01" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "${m}",
    "max_tokens": 1024,
    "messages": [{"role": "user", "content": "Halo!"}]
  }'` },
};
type Format = keyof typeof formats;

const sample = { input: 1420, output: 186 }; // jumlah token contoh untuk hitungan biaya
const pill = "shrink-0 rounded-lg border px-2 py-1 sm:px-3";

/** Garis putus-putus dengan titik "request" yang jalan. */
function Line({ late }: { late?: boolean }) {
  return (
    <span className="relative flex h-2 min-w-2 flex-1 items-center overflow-hidden">
      <span className="w-full border-t border-dashed border-muted-foreground" />
      <span className={`packet absolute inset-0 ${late ? "packet-late" : ""}`}><span className="block size-2 rounded-full bg-brand" /></span>
    </span>
  );
}

/** Hero: pilih format & model, contoh kode ikut berubah. Tidak mengirim request. */
export default function Playground() {
  const [format, setFormat] = useState<Format>("OpenAI");
  const [modelId, setModelId] = useState("");
  const { models } = useModels();
  const popular = models.filter((m) => m.popular);
  const picks = popular.length ? popular : models.slice(0, 6);
  const model = picks.find((m) => m.id === modelId) ?? picks[0];
  const outputPrice = model.outputIdrPer1M ?? 0;
  const cost = (sample.input * model.inputIdrPer1M + sample.output * outputPrice) / 1_000_000;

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
          <Line />
          <span className={`${pill} border-primary bg-primary text-primary-foreground`}>Jagoanpod</span>
          <Line late />
          <span key={model.id} className={`${pill} pop`}>{model.provider}</span>
        </div>

        <div role="group" aria-label="Pilih model" className="flex flex-wrap gap-2">
          {picks.map((m) => (
            <button
              key={m.id}
              type="button"
              aria-pressed={m.id === model.id}
              onClick={() => setModelId(m.id)}
              className={`rounded-lg border px-3 py-2 font-mono text-xs ${m.id === model.id ? "border-primary bg-primary/5 font-bold text-primary" : "hover:border-brand"}`}
            >
              {m.id}
            </button>
          ))}
        </div>

        <CodeBlock code={formats[format].code(model.id)} label={format} highlight={model.id} />

        <div key={model.id} className="pop rounded-xl border bg-muted/60 p-4">
          <p className="font-mono text-xs leading-relaxed text-muted-foreground">
            Input <b className="text-foreground">{formatRupiah(model.inputIdrPer1M)}</b> · Output <b className="text-foreground">{formatRupiah(outputPrice)}</b> / 1 jt token
          </p>
          {model.long && (
            <p className="mt-1.5 text-xs text-muted-foreground">
              Prompt di atas {model.long.aboveK} ribu token: input {formatRupiah(model.long.inputIdrPer1M)}, output {formatRupiah(model.long.outputIdrPer1M ?? 0)}
            </p>
          )}
          <p className="mt-1.5 text-sm">
            Contoh: {sample.input.toLocaleString("id-ID")} token input + {sample.output} output = <b>{formatRupiah(cost)}</b>
          </p>
          <p className="mt-1.5 text-xs text-muted-foreground">Harga per <PriceDate /></p>
        </div>
      </div>
    </div>
  );
}
