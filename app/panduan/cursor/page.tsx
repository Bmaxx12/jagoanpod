import type { Metadata } from "next";
import CodeBlock from "@/components/CodeBlock";
import Guide, { AccountSteps, Troubleshooting } from "@/components/Guide";
import { API_BASE_URL } from "@/lib/config";

export const metadata: Metadata = {
  title: "Cara pakai Jagoanpod di Cursor",
  description: "Langkah demi langkah mengisi API key dan base URL Jagoanpod di Cursor.",
};

export default function CursorGuide() {
  return (
    <Guide title="Cara pakai Jagoanpod di Cursor" intro="Kamu cuma butuh akun Jagoanpod dan Cursor yang sudah ter-install.">
      <AccountSteps />
      <section>
        <h2>3. Isi API key & base URL</h2>
        <p>
          Buka <b>Cursor → Settings → Models</b>. Isi <b>OpenAI API Key</b> dengan key Jagoanpod kamu, aktifkan <b>Override OpenAI Base URL</b>, lalu isi dengan:
        </p>
        <CodeBlock code={API_BASE_URL} label="Base URL" />
      </section>
      <section>
        <h2>4. Tambahkan nama model</h2>
        <p>Tambahkan model yang mau kamu pakai, satu per satu. Misalnya:</p>
        <CodeBlock code="claude-sonnet-5-5" label="Model" />
        <CodeBlock code="deepseek-v4-flash" label="Model" />
      </section>
      <section>
        <h2>5. Tes chat</h2>
        <p>Buka chat di Cursor, pilih model yang tadi ditambahkan, lalu kirim &ldquo;halo&rdquo;. Kalau dibalas, berarti sudah jalan.</p>
      </section>
      <Troubleshooting />
    </Guide>
  );
}
