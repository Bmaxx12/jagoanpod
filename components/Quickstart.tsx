"use client";

import { useState } from "react";
import Link from "next/link";
import CodeBlock from "./CodeBlock";
import ToolIcon from "./ToolIcon";
import { ANTHROPIC_BASE_URL, API_BASE_URL } from "@/lib/config";

// TODO: verifikasi langkah di aplikasi terbaru
const tools = [
  { name: "Cursor", kind: "Editor kode", guide: "/docs/#cursor", hint: "Settings → Models → isi OpenAI API Key, lalu aktifkan Override OpenAI Base URL.",
    code: `Base URL: ${API_BASE_URL}\nAPI Key:  sk-...\nModel:    claude-sonnet-5-5` },
  { name: "Claude Code", kind: "Agen coding di terminal", guide: "/docs/#claude-code", hint: "Set dua environment variable, lalu jalankan claude. Contoh ini untuk macOS / Linux.",
    code: `export ANTHROPIC_BASE_URL="${ANTHROPIC_BASE_URL}"\nexport ANTHROPIC_AUTH_TOKEN="sk-..."\nclaude --model claude-sonnet-5-5` },
  { name: "OpenAI SDK", kind: "Python & JavaScript", guide: "/docs/#quickstart", hint: "Cukup ganti base URL dan API key.",
    code: `import OpenAI from "openai";\n\nconst client = new OpenAI({\n  baseURL: "${API_BASE_URL}",\n  apiKey: "sk-...",\n});` },
  { name: "Anthropic SDK", kind: "Python & JavaScript", hint: "Pakai base URL tanpa /v1.",
    code: `import Anthropic from "@anthropic-ai/sdk";\n\nconst client = new Anthropic({\n  baseURL: "${ANTHROPIC_BASE_URL}",\n  apiKey: "sk-...",\n});` },
  { name: "Cline", kind: "Ekstensi VS Code", hint: "Pilih API Provider: OpenAI Compatible.",
    code: `Base URL: ${API_BASE_URL}\nAPI Key:  sk-...\nModel ID: claude-sonnet-5-5` },
  { name: "Continue", kind: "Asisten di IDE", hint: "Tambahkan model di config.yaml.",
    code: `models:\n  - name: Jagoanpod\n    provider: openai\n    model: claude-sonnet-5-5\n    apiBase: ${API_BASE_URL}\n    apiKey: sk-...` },
  { name: "n8n", kind: "Otomasi workflow", hint: "Buat credential OpenAI, lalu ganti Base URL.",
    code: `API Key:  sk-...\nBase URL: ${API_BASE_URL}` },
];

export default function Quickstart() {
  const [active, setActive] = useState(0);
  const t = tools[active];
  return (
    <div className="grid items-start gap-4 md:grid-cols-[1fr_1.4fr]">
      <ul aria-label="Pilih alat" className="grid grid-cols-2 gap-2">
        {tools.map((tool, i) => (
          <li key={tool.name} data-reveal="zoom" className="last:odd:col-span-2">
            <button
              type="button"
              aria-pressed={i === active}
              onClick={() => setActive(i)}
              className={`flex h-full w-full items-center gap-3 rounded-xl border bg-card p-3 text-left hover:border-brand ${i === active ? "border-primary ring-1 ring-primary" : ""}`}
            >
              <ToolIcon name={tool.name} />
              <span className="min-w-0">
                <span className="block leading-snug font-bold">{tool.name}</span>
                <span className="block text-xs text-muted-foreground">{tool.kind}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
      <div data-reveal="right" className="panel min-w-0" aria-live="polite">
        <h3 className="text-base">Mulai cepat · {t.name}</h3>
        <p className="mt-1 text-sm text-muted-foreground">{t.hint}</p>
        <div className="mt-4"><CodeBlock code={t.code} label={t.name} /></div>
        {t.guide && <Link href={t.guide} className="mt-4 inline-block text-sm font-bold text-primary hover:underline">Docs {t.name} →</Link>}
      </div>
    </div>
  );
}
