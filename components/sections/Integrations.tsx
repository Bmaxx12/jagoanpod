import Quickstart from "@/components/Quickstart";

export default function Integrations() {
  return (
    <section id="integrasi" aria-labelledby="integrasi-judul" className="mx-auto w-full max-w-7xl scroll-mt-16 px-4 py-14">
      <h2 data-reveal="left" id="integrasi-judul" className="text-3xl">Bisa dipakai di</h2>
      <p data-reveal="left" className="mt-2 text-muted-foreground">Arahkan alat kamu ke base URL Jagoanpod. Salin, tempel, selesai.</p>
      <div className="mt-8"><Quickstart /></div>
      <p className="mt-4 text-xs text-muted-foreground">Nama dan logo adalah milik pemiliknya masing-masing. Jagoanpod kompatibel dengan alat ini, bukan partner resminya.</p>
    </section>
  );
}
