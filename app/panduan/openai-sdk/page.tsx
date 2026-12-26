import type { Metadata } from "next";
import CodeBlock from "@/components/CodeBlock";
import Guide, { AccountSteps, Troubleshooting } from "@/components/Guide";
import { API_BASE_URL } from "@/lib/config";

export const metadata: Metadata = {
  title: "Cara pakai Jagoanpod dengan OpenAI SDK",
  description: "Contoh kode Python dan JavaScript memakai OpenAI SDK dengan base URL Jagoanpod.",
};

const python = `from openai import OpenAI

client = OpenAI(
    base_url="${API_BASE_URL}",
    api_key="sk-...",
)

response = client.chat.completions.create(
    model="claude-sonnet-5-5",
    messages=[{"role": "user", "content": "Halo!"}],
)

print(response.choices[0].message.content)`;

const javascript = `import OpenAI from "openai";

const client = new OpenAI({
  baseURL: "${API_BASE_URL}",
  apiKey: "sk-...",
});

const response = await client.chat.completions.create({
  model: "claude-sonnet-5-5",
  messages: [{ role: "user", content: "Halo!" }],
});

console.log(response.choices[0].message.content);`;

export default function OpenAISdkGuide() {
  return (
    <Guide title="Cara pakai Jagoanpod dengan OpenAI SDK" intro="Kode kamu tetap sama. Yang diganti cuma base URL, API key, dan nama model.">
      <AccountSteps />
      <section>
        <h2>3. Pakai di Python</h2>
        <CodeBlock code="pip install openai" />
        <CodeBlock code={python} label="main.py" />
      </section>
      <section>
        <h2>Atau di JavaScript</h2>
        <CodeBlock code="npm install openai" />
        <CodeBlock code={javascript} label="main.mjs" />
      </section>
      <section>
        <h2>4. Amankan API key kamu</h2>
        <p>
          Contoh di atas menulis key langsung supaya gampang dicoba. Untuk project beneran, simpan key di environment variable, jangan di-commit ke GitHub, dan jangan dipasang di kode yang jalan di browser.
        </p>
      </section>
      <Troubleshooting />
    </Guide>
  );
}
