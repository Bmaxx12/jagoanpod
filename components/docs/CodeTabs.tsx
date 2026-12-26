"use client";

import { useState } from "react";
import CodeBlock from "@/components/CodeBlock";

export type Sample = { sdk: string; lang: string; code: string };

/** Contoh kode dengan dua pilihan: SDK dan bahasa. */
export default function CodeTabs({ samples }: { samples: Sample[] }) {
  const [sdk, setSdk] = useState(samples[0].sdk);
  const [lang, setLang] = useState(samples[0].lang);
  const current = samples.find((s) => s.sdk === sdk && s.lang === lang) ?? samples[0];

  const group = (label: string, values: string[], value: string, set: (v: string) => void) => values.length > 1 && (
    <div role="group" aria-label={label} className="flex flex-wrap gap-1">
      {values.map((v) => (
        <button
          key={v}
          type="button"
          aria-pressed={v === value}
          onClick={() => set(v)}
          className={`rounded-lg border px-3 py-2 text-sm font-semibold ${v === value ? "border-primary bg-primary/10 text-primary" : "border-transparent text-muted-foreground hover:text-foreground"}`}
        >
          {v}
        </button>
      ))}
    </div>
  );

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap justify-between gap-2">
        {group("SDK", [...new Set(samples.map((s) => s.sdk))], sdk, setSdk)}
        {group("Bahasa", [...new Set(samples.map((s) => s.lang))], lang, setLang)}
      </div>
      <CodeBlock code={current.code} label={current.lang} colors />
    </div>
  );
}
