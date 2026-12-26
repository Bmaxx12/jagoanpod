import { Card } from "@/components/ui/card";
import { MIN_TOPUP_IDR } from "@/lib/config";
import { formatRupiah } from "@/lib/format";

const steps = [
  { title: "Top-up QRIS", body: `Bayar dari m-banking atau e-wallet mana aja, mulai ${formatRupiah(MIN_TOPUP_IDR)}.` },
  { title: "Bikin API key", body: "Satu key buat semua model. Bisa kasih limit biar aman." },
  { title: "Tempel & pakai", body: "Ganti base URL di Cursor atau SDK kamu, selesai." },
];

export default function HowItWorks() {
  return (
    <section aria-labelledby="cara-kerja" className="mx-auto w-full max-w-6xl px-4 py-14">
      <h2 id="cara-kerja" className="text-3xl">Cara kerjanya</h2>
      <ol className="mt-8 grid gap-4 md:grid-cols-3">
        {steps.map((s, i) => (
          <li key={s.title}>
            <Card className="h-full gap-0 rounded-2xl p-6 text-base">
              <span aria-hidden className="flex size-10 items-center justify-center rounded-full bg-primary font-mono font-bold text-primary-foreground">{i + 1}</span>
              <h3 className="mt-4 text-xl">{s.title}</h3>
              <p className="mt-2 text-muted-foreground">{s.body}</p>
            </Card>
          </li>
        ))}
      </ol>
    </section>
  );
}
