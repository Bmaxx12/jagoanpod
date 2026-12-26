const rupiah = new Intl.NumberFormat("id-ID", { maximumFractionDigits: 0 });

/** 43680 -> "Rp43.680" */
export const formatRupiah = (idr: number) => `Rp${rupiah.format(idr)}`;

/** Anchor baris model di /harga, mis. "gpt-5.6-sol" -> "model-gpt-5-6-sol" */
export const modelAnchor = (id: string) => `model-${id.replace(/[^a-z0-9]+/gi, "-")}`;
