"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/** <details> yang menutup sendiri saat pindah halaman, klik link di dalamnya, klik di luar, atau tekan Escape. */
export default function MenuDetails({ className, children }: { className?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDetailsElement>(null);
  const pathname = usePathname();

  useEffect(() => { ref.current?.removeAttribute("open"); }, [pathname]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = e.target as Element;
      if (!ref.current?.contains(target) || target.closest("a")) ref.current?.removeAttribute("open");
    };
    const onKey = (e: KeyboardEvent) => {
      const menu = ref.current;
      if (e.key !== "Escape" || !menu?.open) return;
      if (menu.contains(document.activeElement)) menu.querySelector("summary")?.focus();
      menu.removeAttribute("open");
    };
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("click", onClick); document.removeEventListener("keydown", onKey); };
  }, []);

  return <details ref={ref} className={className}>{children}</details>;
}
