import { useState } from "react";

/** Salin teks ke clipboard, status kembali ke "idle" setelah 1,5 detik. */
export function useCopy() {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
    setTimeout(() => setStatus("idle"), 1500);
  };
  return { status, copy };
}
