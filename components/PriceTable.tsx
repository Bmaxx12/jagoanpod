"use client";

import { useModels } from "@/hooks/useModels";
import { formatRupiah } from "@/lib/format";

/** Harga ringkas: hanya model dengan `popular: true` di data/models.ts. */
export default function PriceTable() {
  const models = useModels().models.filter((m) => m.popular);
  return (
    <div className="overflow-x-auto rounded-2xl border bg-card shadow-sm">
      <table className="w-full text-left text-sm">
        <thead className="border-b text-xs text-muted-foreground">
          <tr>
            <th scope="col" className="px-3 py-3 font-semibold sm:px-5">Model</th>
            <th scope="col" className="px-3 py-3 text-right font-semibold sm:px-5">Input / 1 jt token</th>
            <th scope="col" className="px-3 py-3 text-right font-semibold sm:px-5">Output / 1 jt token</th>
          </tr>
        </thead>
        <tbody className="divide-y">
          {models.map((m) => (
            <tr key={m.id}>
              <th scope="row" className="px-3 py-4 font-semibold sm:px-5">
                {m.name}
                <span className="block font-mono text-xs font-normal text-muted-foreground">{m.id}</span>
              </th>
              <td className="px-3 py-4 text-right font-mono whitespace-nowrap sm:px-5">{formatRupiah(m.inputIdrPer1M)}</td>
              <td className="px-3 py-4 text-right font-mono whitespace-nowrap sm:px-5">
                {m.outputIdrPer1M === null ? "–" : formatRupiah(m.outputIdrPer1M)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
