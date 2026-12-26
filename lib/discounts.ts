import { ROUTER_MODELS_URL } from "./config";

export type Discounts = Record<string, string>; // nama model di API -> label, mis. "Diskon 20%"

/** Label diskon asli dari router, diambil saat build. Browser tidak bisa mengambilnya langsung (CORS). */
export async function getDiscounts(): Promise<Discounts> {
  try {
    const res = await fetch(ROUTER_MODELS_URL, { signal: AbortSignal.timeout(8000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = await res.json();
    const list: { slug: string; discount_label?: string; discount_on?: string[] }[] = Array.isArray(json) ? json : json.data;
    return Object.fromEntries(list.flatMap((m) => (m.discount_label?.trim() && m.discount_on?.length ? [[m.slug, m.discount_label.trim()]] : [])));
  } catch (e) {
    console.warn("Label diskon tidak terambil, halaman dibuat tanpa diskon:", e);
    return {};
  }
}
