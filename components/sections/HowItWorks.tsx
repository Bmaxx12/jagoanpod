import { MIN_TOPUP_IDR } from "@/lib/config";
import { formatRupiah } from "@/lib/format";

const tag = "rounded-md border bg-card px-2 py-0.5";

// Mock kecil per langkah: ilustrasi, bukan data asli.
const steps = [
  {
    title: "Top-up QRIS",
    points: ["Bayar dari m-banking atau e-wallet mana aja.", `Mulai ${formatRupiah(MIN_TOPUP_IDR)}.`, "Saldo tersimpan dalam Rupiah."],
    mock: (
      <>
        <p className="text-xs text-muted-foreground">QRIS</p>
        <p className="mt-1 font-mono text-2xl font-bold">{formatRupiah(MIN_TOPUP_IDR)}</p>
      </>
    ),
  },
  {
    title: "Bikin API key",
    points: ["Satu key buat semua model.", "Key lengkap cuma tampil sekali.", "Bisa kasih limit biar aman."],
    mock: (
      <>
        <div className="flex items-center justify-between">
          <span className="font-mono text-sm">sk-••••••••</span>
          <span className="rounded-full bg-primary px-2.5 py-0.5 text-xs font-bold text-primary-foreground">Aktif</span>
        </div>
        <div className="mt-3 flex gap-2 font-mono text-xs text-muted-foreground">
          <span className={tag}>pakai limit</span>
          <span className={tag}>semua model</span>
        </div>
      </>
    ),
  },
  {
    title: "Tempel & pakai",
    points: ["Ganti base URL di Cursor atau SDK kamu, selesai.", "Format OpenAI dan Anthropic.", "Pemakaian tercatat di dashboard."],
    mock: (
      <ul className="space-y-2.5 font-mono text-xs">
        <li className="flex justify-between"><span>claude-sonnet-5-5</span><span className="text-primary">✓ jalan</span></li>
        <li className="flex justify-between"><span>deepseek-v4-flash</span><span className="text-primary">✓ jalan</span></li>
      </ul>
    ),
  },
];

export default function HowItWorks() {
  return (
    <section aria-labelledby="cara-kerja" className="mx-auto w-full max-w-7xl px-4 py-14">
      <h2 data-reveal="left" id="cara-kerja" className="text-3xl">Cara kerjanya</h2>
      <p data-reveal="left" className="mt-2 text-muted-foreground">Isi saldo lewat QRIS, bikin key, lalu kirim request ke satu base URL.</p>
      <ol className="mt-8 grid gap-4 md:grid-cols-3">
        {steps.map((s, i) => (
          <li key={s.title} data-reveal="up" className="panel flex flex-col">
            <span aria-hidden className="bump flex size-9 items-center justify-center rounded-full bg-primary font-mono font-bold text-primary-foreground">{i + 1}</span>
            <h3 className="mt-4 text-xl">{s.title}</h3>
            <ul className="mt-2 flex-1 space-y-1 text-sm text-muted-foreground">
              {s.points.map((p) => <li key={p}>{p}</li>)}
            </ul>
            <div aria-hidden className="mt-5 flex min-h-24 flex-col justify-center rounded-xl border bg-muted/60 p-4">{s.mock}</div>
          </li>
        ))}
      </ol>
    </section>
  );
}
