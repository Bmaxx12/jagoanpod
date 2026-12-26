const rupiah = new Intl.NumberFormat("id-ID", { maximumFractionDigits: 0 });

/** 43680 -> "Rp43.680" */
export const formatRupiah = (idr: number) => `Rp${rupiah.format(idr)}`;
