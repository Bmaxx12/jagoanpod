import type { Model } from "@/data/models";
import { formatRupiah } from "@/lib/format";

const show = (idr: number | null | undefined) => (idr == null ? "–" : formatRupiah(idr));

type Kind = "inputIdrPer1M" | "outputIdrPer1M" | "cacheReadIdrPer1M" | "cacheWriteIdrPer1M";

/** Harga input, output, atau cache. Tarif prompt panjang ada di baris kedua, mis. ">100K: Rp10.920". */
export function Price({ model, kind }: { model: Model; kind: Kind }) {
  const { long } = model;
  return (
    <>
      {show(model[kind])}
      {long && long[kind] != null && (
        <span className="mt-1 block text-[11px] font-normal text-muted-foreground sm:text-xs">
          <span aria-hidden className="block sm:inline">&gt;{long.aboveK}K: </span>
          <span className="sr-only">, prompt di atas {long.aboveK} ribu token: </span>
          {show(long[kind])}
        </span>
      )}
    </>
  );
}

/** Dua sel tabel: harga input dan output. */
export default function PriceCells({ model, className }: { model: Model; className: string }) {
  return (
    <>
      <td className={className}><Price model={model} kind="inputIdrPer1M" /></td>
      <td className={className}><Price model={model} kind="outputIdrPer1M" /></td>
    </>
  );
}
