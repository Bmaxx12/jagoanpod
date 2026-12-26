"use client";

import { useState } from "react";
import { flushSync } from "react-dom";
import Link from "next/link";
import { Check, Copy, Search } from "lucide-react";
import { Price } from "@/components/PriceCells";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { Model } from "@/data/models";
import { useCopy } from "@/hooks/useCopy";
import { useModels } from "@/hooks/useModels";
import type { Discounts } from "@/lib/discounts";
import { formatRupiah, modelAnchor } from "@/lib/format";

// Kemampuan hanya dari data API. Jangan menambah label yang tidak ada datanya (mis. "Coding").
const abilities = (m: Model) => [m.vision && "Vision", m.reasoning && "Reasoning", m.type === "chat" ? "Streaming" : "Embedding"].filter((x) => typeof x === "string");
const ALL = "Semua";
const DISCOUNT = "Diskon";

function Tag({ children, strong }: { children: React.ReactNode; strong?: boolean }) {
  return <span className={`rounded-full border px-2.5 py-0.5 text-xs font-bold ${strong ? "border-primary bg-primary text-primary-foreground" : "border-primary/40 text-primary"}`}>{children}</span>;
}

// Inisial, bukan logo: kita bukan partner resmi pemilik model.
function Initial({ provider }: { provider: string }) {
  return <span aria-hidden className="flex size-12 shrink-0 items-center justify-center rounded-xl border bg-muted text-lg font-extrabold text-primary">{provider[0]?.toUpperCase()}</span>;
}

function CopyId({ id }: { id: string }) {
  const { status, copy } = useCopy();
  return (
    <button type="button" onClick={() => copy(id)} aria-label={`Salin nama model ${id}`} className="flex size-8 shrink-0 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground">
      {status === "copied" ? <Check className="size-4 text-primary" aria-hidden /> : <Copy className="size-4" aria-hidden />}
      <span role="status" className="sr-only">{status === "copied" ? "Tersalin" : status === "failed" ? "Gagal menyalin" : ""}</span>
    </button>
  );
}

function Card({ model, discount }: { model: Model; discount?: string }) {
  return (
    <li id={modelAnchor(model.id)} className="flex scroll-mt-24 flex-col rounded-2xl border bg-card p-5 shadow-sm sm:p-6">
      <div className="flex items-center gap-4">
        <Initial provider={model.provider} />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <h3 className="text-lg leading-snug">{model.name}</h3>
            {model.popular && <Tag>Populer</Tag>}
            {discount && <Tag strong>{discount}</Tag>}
          </div>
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

/** Baris ringkas di atas daftar. Klik = lompat ke kartu lengkapnya. */
function Highlights({ title, note, models, discounts, onPick }: { title: string; note: string; models: Model[]; discounts: Discounts; onPick: () => void }) {
  if (!models.length) return null;
  return (
    <section aria-label={title} className="mb-10">
      <h2 className="text-2xl">{title}</h2>
      <p className="mt-1 text-sm text-muted-foreground">{note}</p>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {models.map((m) => (
          <li key={m.id}>
            <a href={`#${modelAnchor(m.id)}`} onClick={onPick} className="flex h-full items-center gap-4 rounded-2xl border bg-card p-4 hover:border-brand">
              <Initial provider={m.provider} />
              <span className="min-w-0">
                <span className="flex flex-wrap items-center gap-x-2 gap-y-1 font-bold">
                  {m.name}
                  {discounts[m.id] && <Tag strong>{discounts[m.id]}</Tag>}
                </span>
                <span className="mt-0.5 block text-xs text-muted-foreground">
                  Input {formatRupiah(m.inputIdrPer1M)}{m.outputIdrPer1M !== null && ` · Output ${formatRupiah(m.outputIdrPer1M)}`} / 1 jt token
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Semua model aktif dalam bentuk kartu, dengan filter kemampuan dan pencarian. */
export default function ModelGrid({ discounts }: { discounts: Discounts }) {
  const { models } = useModels();
  const [filter, setFilter] = useState(ALL);
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const discounted = models.filter((m) => discounts[m.id]);
  const filters = [ALL, ...(discounted.length ? [DISCOUNT] : []), "Vision", "Reasoning", "Embedding"];
  // Langsung dirender, supaya kartu tujuannya sudah ada saat browser melompat ke sana.
  const showAll = () => flushSync(() => { setFilter(ALL); setQuery(""); });
  const matches = (m: Model) => filter === ALL || (filter === DISCOUNT ? !!discounts[m.id] : abilities(m).includes(filter));
  const found = models.filter((m) => matches(m) && `${m.name} ${m.id} ${m.provider}`.toLowerCase().includes(q));

  return (
    <>
      <Highlights title="Lagi diskon" note="Harga yang tampil adalah harga yang kamu bayar." models={discounted} discounts={discounts} onPick={showAll} />
      <Highlights title="Populer" note="Pilihan kami buat mulai. Klik buat lihat detailnya." models={models.filter((m) => m.popular)} discounts={discounts} onPick={showAll} />
      <h2 className="mb-4 text-2xl">Semua model</h2>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div role="group" aria-label="Filter model" className="flex flex-wrap gap-1 rounded-xl bg-muted p-1">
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
        {found.map((m) => <Card key={m.id} model={m} discount={discounts[m.id]} />)}
      </ul>
    </>
  );
}
