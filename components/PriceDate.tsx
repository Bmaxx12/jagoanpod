"use client";

import { useModels } from "@/hooks/useModels";
import { PRICES_UPDATED_AT } from "@/lib/config";

const format = new Intl.DateTimeFormat("id-ID", { dateStyle: "long", timeStyle: "short" });

/** Tanggal harga: waktu pengecekan terakhir kalau live, tanggal snapshot kalau tidak. */
export default function PriceDate() {
  const { checkedAt } = useModels();
  return checkedAt ? format.format(checkedAt) : PRICES_UPDATED_AT;
}
