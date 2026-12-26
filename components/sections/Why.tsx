import { BookOpen, Plug, QrCode, Wallet } from "lucide-react";
import { Card } from "@/components/ui/card";

const reasons = [
  { icon: QrCode, title: "Bayar Rupiah via QRIS", body: "Nggak perlu kartu kredit." },
  { icon: Plug, title: "Satu endpoint", body: "Kompatibel dengan format OpenAI & Anthropic." },
  { icon: Wallet, title: "Prabayar", body: "Bayar sesuai pemakaian, tanpa langganan." },
  { icon: BookOpen, title: "Ramah pemula", body: "Ada panduan langkah demi langkah dan support bahasa Indonesia." },
];

export default function Why() {
  return (
    <section aria-labelledby="kenapa" className="mx-auto w-full max-w-6xl px-4 py-14">
      <h2 id="kenapa" className="text-3xl">Kenapa Jagoanpod</h2>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {reasons.map(({ icon: Icon, title, body }) => (
          <li key={title}>
            <Card className="h-full gap-0 rounded-2xl p-6 text-base">
              <Icon className="size-6 text-brand" strokeWidth={1.75} aria-hidden />
              <h3 className="mt-4 text-lg">{title}</h3>
              <p className="mt-2 text-muted-foreground">{body}</p>
            </Card>
          </li>
        ))}
      </ul>
    </section>
  );
}
