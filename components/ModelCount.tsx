"use client";

import { useModels } from "@/hooks/useModels";

/** Jumlah model aktif, atau jumlah pemilik model (`of="provider"`). */
export default function ModelCount({ of = "model", provider }: { of?: "model" | "provider"; provider?: string }) {
  const { models } = useModels();
  if (of === "provider") return new Set(models.map((m) => m.provider)).size;
  return provider ? `${models.filter((m) => m.provider === provider).length} model` : models.length;
}
