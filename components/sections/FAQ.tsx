import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { faqs } from "@/data/faq";
import { SUPPORT_EMAIL } from "@/lib/config";

export default function FAQ() {
  return (
    <section aria-labelledby="faq" className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-14 md:grid-cols-[1fr_2fr]">
      <div data-reveal="left">
        <h2 id="faq" className="text-3xl">Pertanyaan yang sering muncul</h2>
        <p className="mt-4 text-muted-foreground">
          Masih bingung? Email aja ke <a href={`mailto:${SUPPORT_EMAIL}`} className="font-semibold text-primary hover:underline">{SUPPORT_EMAIL}</a>
        </p>
      </div>
      {/* <details>, bukan accordion shadcn: tanpa JS, dan jawabannya ikut ada di HTML untuk mesin pencari. */}
      <div className="space-y-3">
        {faqs.map((f) => (
          <details key={f.q} data-reveal="right" className="group rounded-2xl border bg-card shadow-sm">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-2xl p-5 font-bold [&::-webkit-details-marker]:hidden">
              {f.q}
              <ChevronDown className="size-5 shrink-0 transition-transform group-open:rotate-180" aria-hidden />
            </summary>
            <div className="px-5 pb-5 text-muted-foreground">
              <p>{f.a}</p>
              {f.link && <Link href={f.link.href} className="mt-2 inline-block font-semibold text-primary hover:underline">{f.link.label} →</Link>}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
