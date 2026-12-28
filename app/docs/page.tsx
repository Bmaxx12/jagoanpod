import Link from "next/link";
import CodeBlock from "@/components/CodeBlock";
import CodeTabs from "@/components/docs/CodeTabs";
import DocsNav from "@/components/docs/DocsNav";
import * as code from "@/components/docs/samples";
import { Button } from "@/components/ui/button";
import { ANTHROPIC_BASE_URL, API_BASE_URL, DASHBOARD_URL, MIN_TOPUP_IDR, REGISTER_URL } from "@/lib/config";
import { formatRupiah } from "@/lib/format";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Docs",
  description: "Dokumentasi API Jagoanpod: mulai cepat, autentikasi, endpoint, streaming, Claude Code, Cursor, dan arti kode error.",
  path: "/docs/",
});

const a = "font-bold text-primary underline";
const C = ({ children }: { children: React.ReactNode }) => <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.88em] break-words">{children}</code>;

function Endpoint({ path, children }: { path: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border bg-card p-4">
      <p className="flex flex-wrap items-center gap-2 font-mono text-sm font-bold">
        <span className="rounded-md bg-primary/5 px-2 py-0.5 text-xs text-primary">POST</span>
        <span className="break-all">{path}</span>
      </p>
      <p className="mt-2 text-muted-foreground">{children}</p>
    </div>
  );
}

function Table({ label, head, rows }: { label: string; head: string[]; rows: React.ReactNode[][] }) {
  return (
    <div tabIndex={0} role="region" aria-label={label} className="overflow-x-auto rounded-2xl border bg-card">
      <table className="w-full text-left text-sm">
        <thead className="border-b text-xs text-muted-foreground">
          <tr>{head.map((h) => <th key={h} scope="col" className="px-4 py-3 font-semibold">{h}</th>)}</tr>
        </thead>
        <tbody className="divide-y">
          {rows.map((row, i) => (
            <tr key={i} className="align-top">
              {row.map((cell, j) => <td key={j} className={`px-4 py-3 ${j === row.length - 1 ? "min-w-56 text-muted-foreground" : "font-mono text-[13px] whitespace-nowrap"}`}>{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// TODO: verifikasi langkah Cursor, Claude Code, Cline, dan Continue di aplikasi terbaru
const sections: { id: string; label: string; title: string; body: React.ReactNode }[] = [
  { id: "quickstart", label: "Mulai cepat", title: "Request pertama kamu", body: (
    <>
      <ol className="list-decimal space-y-2 pl-5">
        <li><a href={REGISTER_URL} className={a}>Daftar akun</a> pakai email.</li>
        <li>Top-up saldo pakai QRIS di <a href={DASHBOARD_URL} className={a}>dashboard</a>, minimal {formatRupiah(MIN_TOPUP_IDR)}.</li>
        <li>Bikin API key di dashboard. Key cuma tampil sekali, jadi langsung copy dan simpan di tempat aman.</li>
        <li>Simpan key itu sebagai environment variable, lalu jalankan contoh di bawah di terminal yang sama.</li>
      </ol>
      <CodeTabs samples={code.setKey} />
      <CodeTabs samples={code.quickstart} />
      <p>Mau pakai model lain? Ganti nama <C>model</C> dengan yang ada di <Link href="/harga/" className={a}>halaman Harga</Link>. Penulisannya harus sama persis.</p>
    </>
  ) },
  { id: "autentikasi", label: "Autentikasi", title: "Autentikasi", body: (
    <>
      <p>Kirim API key di header setiap request. SDK sudah mengurus ini otomatis.</p>
      <CodeBlock code={code.authHeaders} label="Header" colors />
      <ul className="list-disc space-y-2 pl-5">
        <li>Jangan tulis key langsung di kode, jangan di-commit ke GitHub, dan jangan dipasang di kode yang jalan di browser.</li>
        <li>Di dashboard, tiap key bisa dibatasi: batas pemakaian, model yang diizinkan, tanggal kedaluwarsa, dan alamat IP.</li>
        <li>Key bocor? Langsung cabut atau buat ulang di dashboard. Key lama langsung tidak berlaku.</li>
      </ul>
    </>
  ) },
  { id: "endpoint", label: "Endpoint", title: "Endpoint yang tersedia", body: (
    <>
      <Table label="Daftar endpoint" head={["Method", "Endpoint", "Kegunaan"]} rows={[
        ["GET", "/v1/models", "Daftar model aktif beserta harganya. Bisa dibuka tanpa API key."],
        ["POST", "/v1/chat/completions", "Format OpenAI Chat Completions."],
        ["POST", "/v1/responses", "Format OpenAI Responses."],
        ["POST", "/v1/messages", "Format Anthropic Messages. Dipakai Claude Code dan Anthropic SDK."],
        ["POST", "/v1/messages/count_tokens", "Perkiraan jumlah token. Gratis."],
        ["POST", "/v1/embeddings", "Embedding, misalnya dengan text-embedding-3-small."],
      ]} />
      <CodeBlock code={code.listModels} label="cURL" colors />
      <p className="text-muted-foreground">Harga di <C>/v1/models</C> ditulis dalam USD per token. Harga Rupiahnya ada di <Link href="/harga/" className={a}>halaman Harga</Link>.</p>
    </>
  ) },
  { id: "chat", label: "Chat completions", title: "Chat completions", body: (
    <>
      <Endpoint path="/v1/chat/completions">Semua model chat bisa dipanggil lewat format ini, termasuk Claude, Gemini, dan DeepSeek. Pakai role <C>system</C>, <C>user</C>, dan <C>assistant</C>.</Endpoint>
      <CodeBlock code={code.chat} label="Python" colors />
      <p>Tool calling memakai format OpenAI yang sama (<C>tools</C> dan <C>tool_choice</C>), selama modelnya mendukung.</p>
    </>
  ) },
  { id: "gambar", label: "Kirim gambar", title: "Kirim gambar", body: (
    <>
      <p>Tambahkan gambar sebagai <C>image_url</C>. Isinya boleh URL publik atau data base64.</p>
      <CodeBlock code={code.image} label="Python" colors />
      <p>Nggak semua model bisa membaca gambar. Cek nilai <C>supports_vision</C> di <C>GET /v1/models</C>.</p>
    </>
  ) },
  { id: "responses", label: "Responses API", title: "Responses API", body: (
    <>
      <Endpoint path="/v1/responses">Untuk aplikasi yang sudah memakai OpenAI Responses. Bisa dipakai dengan semua model chat.</Endpoint>
      <CodeBlock code={code.responses} label="Python" colors />
    </>
  ) },
  { id: "messages", label: "Anthropic Messages", title: "Anthropic Messages", body: (
    <>
      <Endpoint path="/v1/messages">Untuk Anthropic SDK dan Claude Code. Model selain Claude juga bisa dipanggil lewat format ini.</Endpoint>
      <p>Di Anthropic SDK, isi base URL dengan <C>{ANTHROPIC_BASE_URL}</C>, <b>tanpa</b> <C>/v1</C>, karena SDK menambahkannya sendiri. Contoh lengkapnya ada di <a href="#quickstart" className={a}>Mulai cepat</a>.</p>
      <p>Mau tahu perkiraan jumlah token sebelum mengirim? Ini gratis:</p>
      <CodeBlock code={code.countTokens} label="Python" colors />
    </>
  ) },
  { id: "streaming", label: "Streaming", title: "Streaming", body: (
    <>
      <p>Tambahkan <C>stream=True</C> supaya jawaban muncul sedikit demi sedikit.</p>
      <CodeBlock code={code.streaming} label="Python" colors />
      <p>Kalau koneksi putus di tengah jalan, token yang sudah dihasilkan tetap memotong saldo.</p>
    </>
  ) },
  { id: "coding-agents", label: "Coding agents", title: "Coding agents & editor", body: (
    <>
      <h3 id="claude-code" className="scroll-mt-36 text-xl lg:scroll-mt-24">Claude Code</h3>
      <p>Ganti <C>sk-...</C> dengan API key kamu. Setting di terminal berlaku selama jendela itu terbuka. Supaya permanen, simpan di <C>~/.claude/settings.json</C>.</p>
      <CodeTabs samples={code.claudeCode} />
      <ul className="list-disc space-y-2 pl-5">
        <li><b>Masih minta login:</b> environment variable belum terbaca. Jalankan semuanya di jendela terminal yang sama.</li>
        <li><b>Error 404:</b> cek base URL, pastikan tidak ada <C>/v1</C> di belakangnya.</li>
      </ul>

      <h3 id="cursor" className="scroll-mt-36 pt-4 text-xl lg:scroll-mt-24">Cursor</h3>
      <ol className="list-decimal space-y-2 pl-5">
        <li>Buka <b>Cursor → Settings → Models</b>.</li>
        <li>Isi <b>OpenAI API Key</b> dengan key Jagoanpod kamu.</li>
        <li>Aktifkan <b>Override OpenAI Base URL</b>, lalu isi dengan URL di bawah.</li>
        <li>Tambahkan nama model, misalnya <C>claude-sonnet-5-5</C>, lalu pilih model itu di chat.</li>
      </ol>
      <CodeBlock code={API_BASE_URL} label="Base URL" />

      <h3 id="cline" className="scroll-mt-36 pt-4 text-xl lg:scroll-mt-24">Cline</h3>
      <CodeBlock code={code.cline} label="Pengaturan Cline" />

      <h3 id="continue" className="scroll-mt-36 pt-4 text-xl lg:scroll-mt-24">Continue</h3>
      <CodeBlock code={code.continueYaml} label="config.yaml" />
    </>
  ) },
  { id: "error", label: "Error", title: "Menangani error", body: (
    <>
      <p>Error dikirim dalam format JSON, jadi SDK bisa membacanya langsung.</p>
      <CodeBlock code={code.errorBody} label="JSON" colors />
      <Table label="Daftar kode error" head={["Kode", "Tipe", "Arti dan solusinya"]} rows={[
        ["400", "invalid_request_error", "Isi request salah, atau nama model tidak dikenal. Cek ejaan modelnya."],
        ["401", "authentication_error", "API key salah, dicabut, atau kedaluwarsa. Copy ulang atau buat key baru."],
        ["402", "insufficient_credits", "Saldo habis atau batas pemakaian key tercapai. Top-up atau naikkan batasnya."],
        ["403", "permission_error", "Model atau alamat IP tidak diizinkan untuk key ini."],
        ["429", "rate_limit_error", "Terlalu banyak request. Tunggu sesuai header Retry-After, lalu coba lagi."],
        ["500", "internal_error", "Ada masalah di sisi Jagoanpod. Coba lagi beberapa saat."],
        ["502", "upstream_error", "Penyedia model sedang bermasalah. Coba lagi atau pakai model lain."],
      ]} />
      <p>Coba ulang otomatis cuma untuk <C>429</C>, <C>500</C>, dan <C>502</C>, dengan jeda yang makin lama. Error lain harus diperbaiki dulu.</p>
    </>
  ) },
];

export default function DocsPage() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-14">
      <h1 className="text-4xl sm:text-5xl">Docs</h1>
      <p className="mt-3 max-w-2xl text-lg text-muted-foreground">Satu API key untuk semua model, dengan format OpenAI dan Anthropic. Mulai dari request pertama sampai pasang di Claude Code dan Cursor.</p>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <CodeBlock code={API_BASE_URL} label="Base URL · format OpenAI" />
        <CodeBlock code={ANTHROPIC_BASE_URL} label="Base URL · format Anthropic" />
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        <Button asChild className="h-12 px-6 font-bold"><a href={REGISTER_URL}>Daftar sekarang</a></Button>
        <Button asChild variant="outline" className="h-12 bg-card px-6 font-bold"><a href={DASHBOARD_URL}>Buka dashboard</a></Button>
      </div>

      <div className="mt-10 gap-12 border-t pt-4 lg:grid lg:grid-cols-[220px_minmax(0,1fr)] lg:pt-10">
        <DocsNav items={sections.map(({ id, label }) => ({ id, label }))} />
        <div className="min-w-0 divide-y">
          {sections.map((s, i) => (
            <section key={s.id} id={s.id} aria-labelledby={`${s.id}-judul`} className="scroll-mt-32 space-y-5 py-10 leading-relaxed lg:scroll-mt-16 lg:first:pt-0">
              <div>
                <p aria-hidden className="font-mono text-xs text-muted-foreground">{String(i + 1).padStart(2, "0")} / {s.label}</p>
                <h2 id={`${s.id}-judul`} className="mt-1 text-2xl">{s.title}</h2>
              </div>
              {s.body}
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
