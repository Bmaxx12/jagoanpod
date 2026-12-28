"use client";

import { useSyncExternalStore } from "react";
import { models as snapshot, type Model } from "@/data/models";
import { IDR_PER_USD, MODELS_URL } from "@/lib/config";

type State = { models: Model[]; checkedAt: Date | null }; // checkedAt null = masih pakai snapshot
type ApiPrice = { prompt: string; completion?: string | null; input_cache_read?: string | null; input_cache_write?: string | null }; // USD per token
type ApiModel = {
  id: string;
  name?: string;
  owned_by: string;
  mode: string;
  context_length: number;
  supports_vision?: boolean;
  supports_reasoning?: boolean;
  pricing: ApiPrice;
  pricing_long_context?: (ApiPrice & { threshold_tokens: number }) | null;
};

const providerNames: Record<string, string> = { anthropic: "Anthropic", openai: "OpenAI", gemini: "Google", google: "Google", deepseek: "DeepSeek", byteplus: "ByteDance" };
// Model DeepSeek juga bisa disediakan pihak lain (mis. Netra), jadi pemiliknya dikenali dari nama modelnya.
const providerOf = (m: ApiModel) => (m.id.startsWith("deepseek") ? "DeepSeek" : providerNames[m.owned_by] ?? m.owned_by);
const REFRESH_MS = 60_000;

const initial: State = { models: snapshot, checkedAt: null };
let state = initial;
let lastTry = 0;
const listeners = new Set<() => void>();

const toIdrPer1M = (usdPerToken: string) => Math.round(Number(usdPerToken) * 1e6 * IDR_PER_USD * 100) / 100;

function toModel(m: ApiModel): Model {
  const price = (p: ApiPrice) => ({
    inputIdrPer1M: toIdrPer1M(p.prompt),
    outputIdrPer1M: m.mode === "embedding" || p.completion == null ? null : toIdrPer1M(p.completion),
    cacheReadIdrPer1M: m.mode === "embedding" || p.input_cache_read == null ? null : toIdrPer1M(p.input_cache_read),
    cacheWriteIdrPer1M: m.mode === "embedding" || p.input_cache_write == null ? null : toIdrPer1M(p.input_cache_write),
  });
  const long = m.pricing_long_context;
  const known = snapshot.find((s) => s.id === m.id);
  return {
    id: m.id,
    name: known?.name ?? (m.name || m.id),
    provider: providerOf(m),
    contextK: Math.floor(m.context_length / 1000),
    ...price(m.pricing),
    long: long ? { aboveK: long.threshold_tokens / 1000, ...price(long) } : undefined,
    type: m.mode === "embedding" ? "embedding" : "chat",
    popular: known?.popular,
    vision: m.supports_vision,
    reasoning: m.supports_reasoning,
  };
}

async function refresh() {
  if (Date.now() - lastTry < REFRESH_MS) return;
  lastTry = Date.now();
  try {
    const res = await fetch(MODELS_URL, { cache: "no-store", signal: AbortSignal.timeout(8000) });
    if (!res.ok) return;
    const live = ((await res.json()).data as ApiModel[]).map(toModel);
    // Data aneh lebih baik diabaikan daripada menampilkan harga salah.
    const valid = live.length > 0 && live.every((m) => m.id && m.provider && [m.contextK, m.inputIdrPer1M, m.outputIdrPer1M ?? 0, m.cacheReadIdrPer1M ?? 0, m.cacheWriteIdrPer1M ?? 0, m.long?.aboveK ?? 0, m.long?.inputIdrPer1M ?? 0, m.long?.outputIdrPer1M ?? 0, m.long?.cacheReadIdrPer1M ?? 0, m.long?.cacheWriteIdrPer1M ?? 0].every(Number.isFinite));
    if (!valid) return;
    // Urutan mengikuti snapshot, model baru di belakang.
    const order = (m: Model) => { const i = snapshot.findIndex((s) => s.id === m.id); return i < 0 ? snapshot.length : i; };
    state = { models: live.sort((a, b) => order(a) - order(b)), checkedAt: new Date() };
    listeners.forEach((l) => l());
  } catch {
    // Router tidak terjangkau: tetap pakai data terakhir.
  }
}

const onVisible = () => { if (!document.hidden) refresh(); };

function subscribe(listener: () => void) {
  if (!listeners.size) document.addEventListener("visibilitychange", onVisible);
  listeners.add(listener);
  refresh();
  return () => {
    listeners.delete(listener);
    if (!listeners.size) document.removeEventListener("visibilitychange", onVisible);
  };
}

/** Model & harga langsung dari API. Snapshot di data/models.ts tampil dulu dan jadi cadangan kalau API gagal. */
export const useModels = () => useSyncExternalStore(subscribe, () => state, () => initial);
