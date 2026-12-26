"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

const labels = { idle: "Salin", copied: "Tersalin", failed: "Gagal menyalin" };

export default function CodeBlock({ code, label = "terminal" }: { code: string; label?: string }) {
  const [status, setStatus] = useState<keyof typeof labels>("idle");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
    setTimeout(() => setStatus("idle"), 1500);
  };
  return (
    <div className="overflow-hidden rounded-2xl border border-[#2e2e33] bg-code text-sm text-[#f4f4f5]">
      <div className="flex items-center justify-between border-b border-white/10 py-1 pr-2 pl-4 text-xs text-[#a1a1aa]">
        <span className="font-mono">{label}</span>
        <button type="button" onClick={copy} className="flex min-h-9 items-center gap-1.5 rounded-md px-2 hover:bg-white/10">
          {status === "copied" ? <Check className="size-4" aria-hidden /> : <Copy className="size-4" aria-hidden />}
          <span aria-live="polite">{labels[status]}</span>
        </button>
      </div>
      {/* tabIndex: kode yang melebar bisa di-scroll pakai keyboard */}
      <pre tabIndex={0} className="overflow-x-auto p-4 [scrollbar-color:#52525b_transparent] [scrollbar-width:thin] font-mono text-[13px] leading-relaxed"><code>{code}</code></pre>
    </div>
  );
}
