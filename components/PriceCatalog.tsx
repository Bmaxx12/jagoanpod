"use client";

import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import PriceCells, { Price } from "@/components/PriceCells";
import { Input } from "@/components/ui/input";
import { useModels } from "@/hooks/useModels";
import { formatRupiah, modelAnchor } from "@/lib/format";

const providerAnchor = (p: string) => p.toLowerCase().replace(/[^a-z0-9]+/g, "-");
const formatK = (k: number) => `${k.toLocaleString("id-ID")}K`;
const cell = "px-2 py-4 first:pl-3 last:pr-3 sm:px-5 sm:first:pl-5 sm:last:pr-5";
const num = `${cell} text-right font-mono text-[13px] whitespace-nowrap sm:text-sm`;
// Di HP kolom ini disembunyikan supaya harga langsung kelihatan: provider ada di judul grup, context di bawah nama.
const wide = "hidden sm:table-cell";
// Harga cache jadi kolom di layar lebar, dan pindah ke bawah nama model di layar yang lebih sempit.
const cache = "hidden xl:table-cell";
const providerCol = "hidden lg:table-cell"; // sudah ada di judul grup

/** Tabel semua model, dikelompokkan per provider, dengan filter nama. */
export default function PriceCatalog() {
  const { models, checkedAt } = useModels();
  const [query, setQuery] = useState("");

  // Link ke baris tertentu harus tetap ketemu walau tabel sedang difilter.
  useEffect(() => {
    const showTarget = () => {
      flushSync(() => setQuery("")); // baris harus sudah ada sebelum di-scroll
      document.getElementById(location.hash.slice(1))?.scrollIntoView();
    };
    window.addEventListener("hashchange", showTarget);
    return () => window.removeEventListener("hashchange", showTarget);
  }, []);

  // Link ke model yang belum ada di snapshot: barisnya baru muncul setelah data live masuk.
  useEffect(() => {
    if (checkedAt && !document.querySelector(":target") && document.getElementById(location.hash.slice(1))) location.replace(location.hash);
  }, [checkedAt]);

  const providers = [...new Set(models.map((m) => m.provider))];
  const q = query.trim().toLowerCase();
  const found = models.filter((m) => m.id.toLowerCase().includes(q) || m.name.toLowerCase().includes(q));

  return (
    <>
      <label htmlFor="cari-model" className="block font-semibold">Cari model</label>
      <Input
        id="cari-model"
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="mis. claude atau flash"
        className="mt-2 h-11 max-w-sm bg-card px-4"
      />
      <p role="status" className="mt-2 text-sm text-muted-foreground">
        {found.length ? `${found.length} model` : "Model nggak ketemu. Coba kata lain."}
      </p>
      {found.length > 0 && (
        <div tabIndex={0} role="region" aria-label="Tabel harga semua model" className="mt-4 overflow-x-auto rounded-2xl border bg-card shadow-sm">
          <table className="w-full text-left text-sm">
            <thead className="text-xs text-muted-foreground">
              <tr>
                <th scope="col" className={cell}>Model</th>
                <th scope="col" className={`${cell} ${providerCol}`}>Provider</th>
                <th scope="col" className={`${cell} ${wide} text-right`}>Context</th>
                <th scope="col" className={`${cell} text-right`}>Input / 1 jt token</th>
                <th scope="col" className={`${cell} text-right`}>Output / 1 jt token</th>
                <th scope="col" className={`${cell} ${cache} text-right`}>Baca cache / 1 jt</th>
                <th scope="col" className={`${cell} ${cache} text-right`}>Tulis cache / 1 jt</th>
              </tr>
            </thead>
            {providers.map((provider) => {
              const rows = found.filter((m) => m.provider === provider);
              return rows.length > 0 && (
                <tbody key={provider} id={providerAnchor(provider)} className="scroll-mt-20 divide-y border-t">
                  <tr className="bg-muted/50">
                    <th scope="rowgroup" colSpan={7} className="px-3 py-2 font-bold sm:px-5">{provider}</th>
                  </tr>
                  {rows.map((m) => (
                    <tr key={m.id} id={modelAnchor(m.id)} className="scroll-mt-32 target:bg-primary/10">
                      <th scope="row" className={`${cell} font-mono font-medium break-words sm:whitespace-nowrap`}>
                        {m.id}
                        <span className="block text-xs font-normal text-muted-foreground sm:hidden">Context {formatK(m.contextK)}</span>
                        {m.cacheReadIdrPer1M != null && m.cacheWriteIdrPer1M != null && (
                          <span className="mt-1 block font-sans text-xs font-normal whitespace-normal text-muted-foreground xl:hidden">
                            Cache: baca {formatRupiah(m.cacheReadIdrPer1M)}, tulis {formatRupiah(m.cacheWriteIdrPer1M)}
                          </span>
                        )}
                      </th>
                      <td className={`${cell} ${providerCol}`}>{m.provider}</td>
                      <td className={`${num} ${wide}`}>{formatK(m.contextK)}</td>
                      <PriceCells model={m} className={num} />
                      <td className={`${num} ${cache}`}><Price model={m} kind="cacheReadIdrPer1M" /></td>
                      <td className={`${num} ${cache}`}><Price model={m} kind="cacheWriteIdrPer1M" /></td>
                    </tr>
                  ))}
                </tbody>
              );
            })}
          </table>
        </div>
      )}
    </>
  );
}
