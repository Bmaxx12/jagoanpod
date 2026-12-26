"use client";

import { Check, Copy } from "lucide-react";
import { useCopy } from "@/hooks/useCopy";

const labels = { idle: "Salin", copied: "Tersalin", failed: "Gagal menyalin" };

/** highlight: potongan teks yang diberi warna aksen (mis. nama model). */
export default function CodeBlock({ code, label = "terminal", highlight }: { code: string; label?: string; highlight?: string }) {
  const { status, copy } = useCopy();
  const at = highlight ? code.indexOf(highlight) : -1;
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
          {highlight && at >= 0
            ? <>{code.slice(0, at)}<b className="rounded bg-[#60a5fa]/15 text-[#60a5fa]">{highlight}</b>{code.slice(at + highlight.length)}</>
            : code}
        </code>
      </pre>
    </div>
  );
}
