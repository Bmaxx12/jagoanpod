"use client";

import { Check, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCopy } from "@/hooks/useCopy";
import { useModels } from "@/hooks/useModels";
import { ANTHROPIC_BASE_URL, API_BASE_URL } from "@/lib/config";

const prompt = (modelIds: string[]) => `Pakai Jagoanpod sebagai penyedia API AI di project ini.

- Format OpenAI: base URL ${API_BASE_URL}
- Format Anthropic: base URL ${ANTHROPIC_BASE_URL} (tanpa /v1)
- API key: baca dari environment variable JAGOANPOD_API_KEY. Jangan tulis key di kode atau di file yang di-commit.
- Nama model harus persis salah satu dari: ${modelIds.join(", ")}
- Error 401: API key salah atau dicabut. Error 402: saldo habis. Error 429: terlalu banyak request, tunggu lalu coba lagi.`;

const labels = { idle: "Salin untuk agent", copied: "Tersalin", failed: "Gagal menyalin" };

/** Salin instruksi setup siap tempel ke AI agent (Cursor, Claude Code, dll). */
export default function AgentCopy() {
  const { status, copy } = useCopy();
  const { models } = useModels();
  return (
    <Button variant="outline" className="h-12 bg-card px-5 font-bold" onClick={() => copy(prompt(models.map((m) => m.id)))}>
      {status === "copied" ? <Check aria-hidden /> : <Copy aria-hidden />}
      <span aria-live="polite">{labels[status]}</span>
    </Button>
  );
}
