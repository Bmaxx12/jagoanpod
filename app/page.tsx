import { Button } from "@/components/ui/button";
import { LOGIN_URL, MIN_TOPUP_IDR, REGISTER_URL } from "@/lib/config";
import { formatRupiah } from "@/lib/format";

// Halaman sementara Fase 1, diganti section landing di Fase 3.
export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col items-start justify-center gap-6 px-4 py-16">
      <h1 className="text-4xl sm:text-5xl">Satu API key, semua model AI.</h1>
      <p className="text-lg text-muted-foreground">
        Top-up pakai QRIS mulai <span className="font-mono">{formatRupiah(MIN_TOPUP_IDR)}</span>, tanpa kartu kredit.
      </p>
      <div className="flex flex-wrap gap-3">
        <Button asChild>
          <a href={REGISTER_URL}>Daftar sekarang</a>
        </Button>
        <Button asChild variant="outline">
          <a href={LOGIN_URL}>Masuk</a>
        </Button>
      </div>
    </main>
  );
}
