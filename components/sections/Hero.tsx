import AgentCopy from "@/components/AgentCopy";
import Playground from "@/components/Playground";
import { Button } from "@/components/ui/button";
import { models } from "@/data/models";
import { MIN_TOPUP_IDR, REGISTER_URL } from "@/lib/config";
import { formatRupiah } from "@/lib/format";

// Hanya angka yang bisa dihitung dari data sendiri. Jangan tambah statistik pengguna/token.
const stats = [
  { value: models.length, label: "Model" },
  { value: new Set(models.map((m) => m.provider)).size, label: "Pemilik model" },
  { value: 1, label: "API key" },
  { value: formatRupiah(MIN_TOPUP_IDR), label: "Min. top-up" },
];

export default function Hero() {
  return (
    <section className="mx-auto grid w-full max-w-7xl items-center gap-12 px-4 pt-12 pb-14 lg:grid-cols-[1fr_1.05fr] lg:pt-20 lg:pb-20">
      <div className="min-w-0">
        <p className="mb-4 font-semibold text-muted-foreground">Gateway kompatibel OpenAI & Anthropic</p>
        <h1 className="text-5xl leading-[1.08] sm:text-6xl xl:text-7xl xl:leading-[1.08]">Satu API key, semua model AI.</h1>
        <p className="mt-6 max-w-xl text-lg text-muted-foreground sm:text-xl sm:leading-relaxed">
          Top-up pakai QRIS mulai {formatRupiah(MIN_TOPUP_IDR)}. Langsung pakai di Cursor, Claude Code, atau aplikasi kamu, tanpa kartu kredit.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild className="h-12 px-6 font-bold"><a href={REGISTER_URL}>Daftar sekarang</a></Button>
          <AgentCopy />
        </div>
        <dl className="mt-10 grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse">
              <dt className="text-sm text-muted-foreground">{s.label}</dt>
              <dd className="text-2xl font-extrabold tracking-tight">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="min-w-0"><Playground /></div>
    </section>
  );
}
