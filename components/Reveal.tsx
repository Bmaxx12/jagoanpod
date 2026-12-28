"use client";

import { useEffect, useRef } from "react";

/**
 * Elemen `data-reveal="up|left|right|zoom"` di dalamnya muncul bergiliran saat di-scroll (gaya di globals.css).
 * Yang disembunyikan hanya elemen di bawah layar, dan hanya kalau JS jalan, jadi isi tidak pernah hilang tanpa JS.
 */
export default function Reveal({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const items = [...ref.current!.querySelectorAll<HTMLElement>("[data-reveal]")].filter((el) => el.getBoundingClientRect().top > innerHeight);
    const observer = new IntersectionObserver((entries) => {
      // Yang muncul bersamaan diberi jeda satu-satu; jeda dibatasi supaya tidak lama menunggu.
      let shown = 0;
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        const el = e.target as HTMLElement;
        observer.unobserve(el);
        el.classList.remove("reveal-wait");
        if (e.boundingClientRect.bottom < 0) continue; // terlewati karena loncat: langsung tampil
        el.style.setProperty("--reveal-delay", `${Math.min(shown++, 7) * 90}ms`);
        el.classList.add("reveal-in");
      }
    }, { rootMargin: "100000px 0px -10% 0px" }); // margin atas besar: yang sudah terlewati ikut terhitung
    items.forEach((el) => { el.classList.add("reveal-wait"); observer.observe(el); });
    return () => {
      observer.disconnect();
      items.forEach((el) => el.classList.remove("reveal-wait"));
    };
  }, []);

  // overflow-x-clip: geseran dari kanan tidak memunculkan scroll samping.
  return <div ref={ref} className="overflow-x-clip">{children}</div>;
}
