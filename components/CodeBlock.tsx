"use client";

import { Check, Copy } from "lucide-react";
import { useCopy } from "@/hooks/useCopy";

const labels = { idle: "Salin", copied: "Tersalin", failed: "Gagal menyalin" };

// String dan komentar. Cukup untuk contoh pendek; ganti ke Shiki kalau butuh pewarnaan lengkap.
const tokens = /("(?:[^"\\\n]|\\.)*"|(?<=^|\s)(?:#|\/\/)[^\n]*)/m;
const colorize = (code: string) => code.split(tokens).map((part, i) => (
  i % 2 ? <span key={i} className={part[0] === "\"" ? "text-[#86efac]" : "text-[#a1a1aa]"}>{part}</span> : part
));

/** colors: warnai string dan komentar.
    highlight: potongan teks yang diberi warna aksen (mis. nama model). Sisa kode diredupkan, kecuali URL. */
export default function CodeBlock({ code, label = "terminal", highlight, colors }: { code: string; label?: string; highlight?: string; colors?: boolean }) {
  const { status, copy } = useCopy();
  const url = highlight ? code.match(/https?:\/\/\S+/)?.[0] : undefined;
  return (
    <div className="overflow-hidden rounded-2xl border border-[#2e2e33] bg-code text-sm text-[#f4f4f5]">
      <div className="flex items-center justify-between border-b border-white/10 py-1 pr-2 pl-4 text-xs text-[#a1a1aa]">
        <span className="font-mono">{label}</span>
        <button type="button" onClick={() => copy(code)} className="flex min-h-9 items-center gap-1.5 rounded-md px-2 hover:bg-white/10">
          {status === "copied" ? <Check className="size-4" aria-hidden /> : <Copy className="size-4" aria-hidden />}
          <span aria-live="polite">{labels[status]}</span>
        </button>
      </div>
      {/* tabIndex: kode yang melebar bisa di-scroll pakai keyboard */}
      <pre tabIndex={0} className="overflow-x-auto p-4 [scrollbar-color:#52525b_transparent] [scrollbar-width:thin] font-mono text-[13px] leading-relaxed">
        <code>
          {highlight && url ? (
            <span className="text-[#a1a1aa]">
              {code.split(/(https?:\/\/\S+|"model": "[^"]+")/).map((part, i) => {
                if (part === url) return <span key={i} className="text-white">{part}</span>;
                if (part !== `"model": "${highlight}"`) return part;
                return <span key={i}>&quot;model&quot;: &quot;<b className="rounded bg-[#60a5fa]/15 text-[#60a5fa]">{highlight}</b>&quot;</span>;
              })}
            </span>
          ) : colors ? colorize(code) : code}
        </code>
      </pre>
    </div>
  );
}
