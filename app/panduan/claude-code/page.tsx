import type { Metadata } from "next";
import CodeBlock from "@/components/CodeBlock";
import Guide, { AccountSteps, Troubleshooting } from "@/components/Guide";
import { ANTHROPIC_BASE_URL } from "@/lib/config";

export const metadata: Metadata = {
  title: "Cara pakai Jagoanpod di Claude Code",
  description: "Setting environment variable Claude Code supaya pakai saldo Jagoanpod, untuk macOS, Linux, dan Windows.",
};

const bash = `export ANTHROPIC_BASE_URL="${ANTHROPIC_BASE_URL}"
export ANTHROPIC_AUTH_TOKEN="sk-..."`;

const powershell = `$env:ANTHROPIC_BASE_URL="${ANTHROPIC_BASE_URL}"
$env:ANTHROPIC_AUTH_TOKEN="sk-..."`;

export default function ClaudeCodeGuide() {
  return (
    <Guide title="Cara pakai Jagoanpod di Claude Code" intro="Claude Code bisa diarahkan ke Jagoanpod lewat dua environment variable.">
      <AccountSteps />
      <section>
        <h2>3. Set environment variable</h2>
        <p>Ganti <code className="font-mono">sk-...</code> dengan API key kamu, lalu jalankan di terminal.</p>
        <h3 className="pt-2 text-lg">macOS / Linux</h3>
        <CodeBlock code={bash} label="bash / zsh" />
        <h3 className="pt-2 text-lg">Windows PowerShell</h3>
        <CodeBlock code={powershell} label="PowerShell" />
        <p className="text-muted-foreground">
          Setting ini berlaku selama jendela terminal itu terbuka. Base URL untuk Claude Code <b className="text-foreground">tanpa</b>{" "}
          <code className="font-mono">/v1</code>.
        </p>
      </section>
      <section>
        <h2>4. Jalankan Claude Code</h2>
        <p>Di jendela terminal yang sama, jalankan dengan nama model yang tersedia di Jagoanpod:</p>
        <CodeBlock code="claude --model claude-sonnet-5-5" />
      </section>
      <section>
        <h2>5. Cek berhasil</h2>
        <p>Kirim pesan singkat. Kalau dibalas dan pemakaiannya muncul di dashboard, berarti sudah lewat Jagoanpod.</p>
      </section>
      <Troubleshooting>
        <li><b>Masih minta login:</b> environment variable belum terbaca. Ulangi langkah 3 dan 4 di jendela terminal yang sama.</li>
        <li><b>Error 404:</b> cek base URL, pastikan tidak ada <code className="font-mono">/v1</code> di belakangnya.</li>
      </Troubleshooting>
    </Guide>
  );
}
