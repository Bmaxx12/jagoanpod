import type { Model } from "@/data/models";
import { formatRupiah } from "@/lib/format";

const show = (idr: number | null) => (idr === null ? "–" : formatRupiah(idr));

/** Dua sel harga (input, output). Tarif prompt panjang ada di baris kedua, mis. ">100K: Rp10.920". */
export default function PriceCells({ model, className }: { model: Model; className: string }) {
  const { long } = model;
  const cells = [
    { key: "input", base: model.inputIdrPer1M, high: long?.inputIdrPer1M ?? null },
    { key: "output", base: model.outputIdrPer1M, high: long?.outputIdrPer1M ?? null },
  ];
  return cells.map((c) => (
    <td key={c.key} className={className}>
      {show(c.base)}
      {long && c.high !== null && (
        <span className="mt-1 block text-[11px] text-muted-foreground sm:text-xs">
          <span aria-hidden className="block sm:inline">&gt;{long.aboveK}K: </span>
          <span className="sr-only">, prompt di atas {long.aboveK} ribu token: </span>
          {show(c.high)}
        </span>
      )}
    </td>
  ));
}
