"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/** <details> yang menutup sendiri saat pindah halaman, klik di luar, atau tekan Escape. */
export default function MenuDetails({ className, children }: { className?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDetailsElement>(null);
  const pathname = usePathname();

  useEffect(() => { ref.current?.removeAttribute("open"); }, [pathname]);

  useEffect(() => {
    const close = (e: Event) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !ref.current?.contains(e.target as Node)) ref.current?.removeAttribute("open");
    };
    document.addEventListener("click", close);
    document.addEventListener("keydown", close);
    return () => { document.removeEventListener("click", close); document.removeEventListener("keydown", close); };
  }, []);

  return <details ref={ref} className={className}>{children}</details>;
}
