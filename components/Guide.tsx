import Link from "next/link";
import { DASHBOARD_URL, MIN_TOPUP_IDR, REGISTER_URL } from "@/lib/config";
import { formatRupiah } from "@/lib/format";

const a = "font-bold text-primary underline";

/** Kerangka halaman panduan: judul + langkah bernomor + troubleshooting. */
export default function Guide({ title, intro, children }: { title: string; intro: string; children: React.ReactNode }) {
  return (
    <article className="mx-auto w-full max-w-3xl px-4 py-14">
      <Link href="/panduan/" className="text-sm font-semibold text-primary hover:underline">← Semua panduan</Link>
      <h1 className="mt-4 text-4xl text-balance">{title}</h1>
      <p className="mt-3 text-lg text-muted-foreground">{intro}</p>
      {/* TODO: verifikasi langkah di aplikasi terbaru */}
      <div className="mt-10 space-y-10 [&_h2]:text-2xl [&>section]:space-y-3">{children}</div>
    </article>
  );
}

/** Langkah 1 & 2, sama untuk semua panduan. */
export function AccountSteps() {
  return (
    <>
      <section>
        <h2>1. Daftar & top-up</h2>
        <p>
          <a href={REGISTER_URL} className={a}>Daftar</a>, lalu top-up saldo pakai QRIS (minimal {formatRupiah(MIN_TOPUP_IDR)}) di{" "}
          <a href={DASHBOARD_URL} className={a}>dashboard</a>.
        </p>
      </section>
      <section>
        <h2>2. Bikin API key</h2>
        <p>Buat API key baru di dashboard, lalu langsung copy. Key cuma tampil sekali, jadi simpan di tempat aman dan jangan dibagikan.</p>
      </section>
    </>
  );
}

/** Error yang sama di semua alat, ditambah poin khusus lewat children. */
export function Troubleshooting({ children }: { children?: React.ReactNode }) {
  return (
    <section>
      <h2>Kalau ada masalah</h2>
      <ul className="list-disc space-y-2 pl-5 text-muted-foreground [&_b]:text-foreground">
        <li><b>Error 401:</b> API key salah atau sudah dicabut. Copy ulang, atau buat key baru.</li>
        <li><b>Error 402:</b> saldo habis. Top-up dulu di dashboard.</li>
        <li>
          <b>Model tidak ditemukan:</b> cek ejaan nama model. Harus sama persis dengan yang ada di{" "}
          <Link href="/harga/" className={a}>halaman Harga</Link>.
        </li>
        {children}
      </ul>
    </section>
  );
}
