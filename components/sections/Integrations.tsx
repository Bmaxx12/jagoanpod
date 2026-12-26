import Link from "next/link";
import { ArrowRight } from "lucide-react";

const tools = [
  { name: "Cursor", guide: "/panduan/cursor/" },
  { name: "Claude Code", guide: "/panduan/claude-code/" },
  { name: "OpenAI SDK", guide: "/panduan/openai-sdk/" },
  { name: "Anthropic SDK" },
  { name: "Cline" },
  { name: "Continue" },
  { name: "n8n" },
];

const box = "flex h-full min-h-16 items-center justify-between gap-2 rounded-2xl border bg-card px-5 py-4 font-bold";

export default function Integrations() {
  return (
    <section aria-labelledby="integrasi" className="mx-auto w-full max-w-6xl px-4 py-14">
      <h2 id="integrasi" className="text-3xl">Bisa dipakai di</h2>
      <p className="mt-2 text-muted-foreground">Kompatibel dengan alat yang bisa ganti base URL OpenAI atau Anthropic.</p>
      <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {tools.map(({ name, guide }) => (
          <li key={name}>
            {guide ? (
              <Link href={guide} className={`${box} hover:border-brand`}>
                {name}
                <span className="flex items-center gap-1 text-sm font-semibold text-primary">Panduan <ArrowRight className="size-4" aria-hidden /></span>
              </Link>
            ) : (
              <div className={box}>{name}</div>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
