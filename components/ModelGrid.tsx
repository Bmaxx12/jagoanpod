"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Copy, Search } from "lucide-react";
import { Price } from "@/components/PriceCells";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { Model } from "@/data/models";
import { useCopy } from "@/hooks/useCopy";
import { useModels } from "@/hooks/useModels";

// Kemampuan hanya dari data API. Jangan menambah label yang tidak ada datanya (mis. "Coding").
const abilities = (m: Model) => [m.vision && "Vision", m.reasoning && "Reasoning", m.type === "chat" ? "Streaming" : "Embedding"].filter((x) => typeof x === "string");
const filters = ["Semua", "Vision", "Reasoning", "Embedding"];

function CopyId({ id }: { id: string }) {
  const { status, copy } = useCopy();
  return (
    <button type="button" onClick={() => copy(id)} aria-label={`Salin nama model ${id}`} className="flex size-8 shrink-0 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground">
      {status === "copied" ? <Check className="size-4 text-primary" aria-hidden /> : <Copy className="size-4" aria-hidden />}
      <span role="status" className="sr-only">{status === "copied" ? "Tersalin" : status === "failed" ? "Gagal menyalin" : ""}</span>
    </button>
  );
}

function Card({ model }: { model: Model }) {
  return (
    <li className="flex flex-col rounded-2xl border bg-card p-5 shadow-sm sm:p-6">
      <div className="flex items-center gap-4">
        {/* Inisial, bukan logo: kita bukan partner resmi pemilik model. */}
        <span aria-hidden className="flex size-12 shrink-0 items-center justify-center rounded-xl border bg-muted text-lg font-extrabold text-primary">{model.provider[0]?.toUpperCase()}</span>
        <div className="min-w-0 flex-1">
          <h2 className="text-lg leading-snug">{model.name}</h2>
          <p className="flex items-center gap-1">
            <span className="min-w-0 font-mono text-xs break-all text-muted-foreground">{model.id}</span>
            <CopyId id={model.id} />
          </p>
        </div>
      </div>

      <dl className="mt-5 grid grid-cols-2 divide-x rounded-xl border bg-muted/50">
        {(["inputIdrPer1M", "outputIdrPer1M"] as const).map((kind) => (
          <div key={kind} className="p-3.5">
            <dt className="text-xs text-muted-foreground">{kind === "inputIdrPer1M" ? "Input" : "Output"} / 1 jt token</dt>
            <dd className="mt-1 text-lg font-extrabold tracking-tight"><Price model={model} kind={kind} /></dd>
          </div>
        ))}
      </dl>

      <p className="mt-5 text-xs text-muted-foreground">Kemampuan</p>
      <ul className="mt-2 mb-6 flex flex-wrap gap-2">
        {abilities(model).map((x) => <li key={x} className="rounded-full border px-3 py-1 text-sm font-semibold">{x}</li>)}
      </ul>

      <div className="mt-auto flex items-end justify-between gap-3">
        <p>
          <span className="block text-xs text-muted-foreground">Context (token)</span>
          <span className="font-extrabold">{model.contextK.toLocaleString("id-ID")}K</span>
        </p>
        <Button asChild variant="outline" className="h-10 bg-card px-4 font-bold"><Link href="/docs/">Cara pakai</Link></Button>
      </div>
    </li>
  );
}

/** Semua model aktif dalam bentuk kartu, dengan filter kemampuan dan pencarian. */
export default function ModelGrid() {
  const { models } = useModels();
  const [filter, setFilter] = useState(filters[0]);
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const found = models.filter((m) => (filter === filters[0] || abilities(m).includes(filter)) && `${m.name} ${m.id} ${m.provider}`.toLowerCase().includes(q));

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div role="group" aria-label="Filter kemampuan" className="flex flex-wrap gap-1 rounded-xl bg-muted p-1">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={f === filter}
              onClick={() => setFilter(f)}
              className={`rounded-lg px-3 py-2 text-sm font-semibold sm:px-4 ${f === filter ? "bg-card shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
            >
              {f}
            </button>
          ))}
        </div>
        <div className="relative w-full sm:w-80">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
          <Input type="search" aria-label="Cari model atau provider" placeholder="Cari model atau provider..." value={query} onChange={(e) => setQuery(e.target.value)} className="h-11 bg-card pl-10" />
        </div>
      </div>
      <p role="status" className="mt-4 text-sm text-muted-foreground">{found.length ? `${found.length} model` : "Model nggak ketemu. Coba kata atau filter lain."}</p>
      <ul className="mt-4 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {found.map((m) => <Card key={m.id} model={m} />)}
      </ul>
    </>
  );
}
