"use client";

import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";
import MenuDetails from "@/components/layout/MenuDetails";

type Item = { id: string; label: string };

/** Daftar isi docs. Bagian yang sedang dibaca ditandai. Di HP jadi menu lipat. */
export default function DocsNav({ items }: { items: Item[] }) {
  const [active, setActive] = useState(items[0].id);

  useEffect(() => {
    // Aktif = bagian terakhir yang judulnya sudah lewat sepertiga atas layar.
    const update = () => {
      const passed = items.filter((i) => (document.getElementById(i.id)?.getBoundingClientRect().top ?? Infinity) < innerHeight / 3);
      setActive((passed.at(-1) ?? items[0]).id);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [items]);

  const list = (
    <ol className="space-y-0.5 text-sm">
      {items.map((item, i) => (
        <li key={item.id}>
          <a
            href={`#${item.id}`}
            aria-current={item.id === active ? "location" : undefined}
            className={`flex items-center gap-3 rounded-lg border px-3 py-2 ${item.id === active ? "border-border bg-muted font-bold" : "border-transparent text-muted-foreground hover:text-foreground"}`}
          >
            <span aria-hidden className="font-mono text-[11px] text-primary">{String(i + 1).padStart(2, "0")}</span>
            {item.label}
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <>
      <nav aria-label="Isi docs" className="sticky top-24 hidden max-h-[calc(100dvh-7rem)] self-start overflow-y-auto lg:block">
        <p className="mb-3 px-3 text-xs font-semibold text-muted-foreground">Di bagian ini</p>
        {list}
      </nav>
      <nav aria-label="Isi docs" className="sticky top-[65px] z-30 -mx-4 border-b bg-background px-4 py-2 lg:hidden">
        <MenuDetails className="group relative">
          <summary className="flex cursor-pointer list-none items-center justify-between rounded-lg border px-3 py-2.5 text-sm font-bold [&::-webkit-details-marker]:hidden">
            {items.find((i) => i.id === active)?.label}
            <ChevronDown className="size-4 transition-transform group-open:rotate-180" aria-hidden />
          </summary>
          <div className="absolute inset-x-0 top-full mt-2 max-h-[60dvh] overflow-y-auto rounded-2xl border bg-card p-2 shadow-xl">{list}</div>
        </MenuDetails>
      </nav>
    </>
  );
}
