import Image from "next/image";
import type { Model } from "@/data/models";

// Logo warna asli dari @lobehub/icons-static-svg (MIT), hanya untuk menandai model. Bukan partner.
const byProvider: Record<string, string> = { Anthropic: "claude", OpenAI: "openai", Google: "gemini", DeepSeek: "deepseek", byteplus: "bytedance" };

/** Logo model. Pemilik yang belum ada logonya tampil sebagai inisial. */
export default function ModelLogo({ model }: { model: Model }) {
  // DeepSeek juga bisa disediakan pihak lain, jadi dikenali dari nama modelnya.
  const logo = model.id.startsWith("deepseek") ? "deepseek" : byProvider[model.provider];
  return (
    <span aria-hidden className="flex size-12 shrink-0 items-center justify-center rounded-xl border bg-muted text-lg font-extrabold text-primary">
      {logo
        ? <Image src={`/logos/${logo}.svg`} width={24} height={24} alt="" className={`size-6 ${logo === "openai" ? "dark:invert" : ""}`} />
        : model.provider[0]?.toUpperCase()}
    </span>
  );
}
