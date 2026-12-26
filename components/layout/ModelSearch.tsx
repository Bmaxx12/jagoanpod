"use client";

import { useEffect, useRef, useState } from "react";
import { Search } from "lucide-react";
import { useModels } from "@/hooks/useModels";
import { formatRupiah, modelAnchor } from "@/lib/format";

/** Tombol + dialog pencarian model (Ctrl K / Cmd K). Hasilnya menuju baris model di /harga. */
export default function ModelSearch() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const { models } = useModels();
  const q = query.trim().toLowerCase();
  const found = models.filter((m) => `${m.name} ${m.id} ${m.provider}`.toLowerCase().includes(q));

  const open = () => {
    setQuery("");
    setActive(0);
    document.querySelectorAll("nav details[open]").forEach((d) => d.removeAttribute("open"));
    if (!dialog.current?.open) dialog.current?.showModal();
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        open();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (!found.length) return;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      const next = (active + (e.key === "ArrowDown" ? 1 : -1) + found.length) % found.length;
      setActive(next);
      document.getElementById(`hasil-${next}`)?.scrollIntoView({ block: "nearest" });
    } else if (e.key === "Enter") {
      e.preventDefault();
      document.getElementById(`hasil-${active}`)?.click();
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={open}
        aria-label="Cari model"
        className="flex h-10 min-w-10 items-center justify-center gap-2.5 rounded-lg border text-sm text-muted-foreground hover:border-brand xl:w-60 xl:justify-start xl:px-3"
      >
        <Search className="size-4 text-foreground xl:text-muted-foreground" aria-hidden />
        <span className="hidden xl:inline">Cari model...</span>
        <kbd className="ml-auto hidden rounded-md border px-1.5 py-0.5 font-mono text-[11px] xl:inline">Ctrl K</kbd>
      </button>

      <dialog
        ref={dialog}
        aria-label="Cari model"
        onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close(); }}
        className="mx-auto mt-[12vh] w-[calc(100%-2rem)] max-w-xl rounded-2xl border bg-card p-0 text-foreground shadow-2xl backdrop:bg-black/50"
      >
        <div className="flex items-center gap-3 border-b px-4">
          <Search className="size-5 shrink-0 text-muted-foreground" aria-hidden />
          <input
            autoFocus
            role="combobox"
            aria-label="Nama model"
            aria-expanded="true"
            aria-controls="hasil-model"
            aria-activedescendant={found.length ? `hasil-${active}` : undefined}
            value={query}
            onChange={(e) => { setQuery(e.target.value); setActive(0); }}
            onKeyDown={onKeyDown}
            placeholder="Cari model..."
            className="h-14 min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground"
          />
          <button type="button" onClick={() => dialog.current?.close()} className="rounded-md border px-2 py-1 text-xs text-muted-foreground hover:text-foreground">Tutup</button>
        </div>
        <ul id="hasil-model" role="listbox" aria-label="Hasil" className="max-h-[50vh] overflow-y-auto p-2">
          {found.map((m, i) => (
            <li key={m.id} role="presentation">
              {/* <a> biasa, bukan <Link>: baris tujuan disorot lewat CSS :target. */}
              <a
                id={`hasil-${i}`}
                role="option"
                aria-selected={i === active}
                tabIndex={-1}
                href={`/harga/#${modelAnchor(m.id)}`}
                onClick={() => dialog.current?.close()}
                onMouseMove={() => setActive(i)}
                className={`flex items-center justify-between gap-4 rounded-xl px-3 py-2.5 ${i === active ? "bg-muted" : ""}`}
              >
                <span className="min-w-0">
                  <span className="block font-bold">{m.name}</span>
                  <span className="block truncate font-mono text-xs text-muted-foreground">{m.id}</span>
                </span>
                <span className="shrink-0 text-right text-xs text-muted-foreground">
                  <span className="block font-mono text-sm text-foreground">{formatRupiah(m.inputIdrPer1M)}</span>
                  input / 1 jt
                </span>
              </a>
            </li>
          ))}
        </ul>
        {!found.length && <p role="status" className="px-5 pb-6 text-muted-foreground">Model nggak ketemu. Coba kata lain.</p>}
      </dialog>
    </>
  );
}
