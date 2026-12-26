// Snapshot harga dari docs/PRD.md bagian 5: tampil sebelum harga live (hooks/useModels.ts) masuk dan kalau API gagal.
// Nama tampilan dan `popular` juga diambil dari sini. Kalau diubah, perbarui juga PRICES_UPDATED_AT di lib/config.ts.
export type Model = {
  id: string;          // nama model di API
  name: string;        // nama tampilan
  provider: string;
  contextK: number;    // context window dalam ribu token
  inputIdrPer1M: number;
  outputIdrPer1M: number | null; // null untuk embedding
  type: "chat" | "embedding";
  popular?: boolean;
  vision?: boolean;    // bisa membaca gambar
  reasoning?: boolean;
  long?: { aboveK: number; inputIdrPer1M: number; outputIdrPer1M: number | null }; // tarif kalau prompt lebih dari aboveK ribu token
};

export const models: Model[] = [
  { id: "claude-sonnet-5-5", name: "Claude Sonnet 5.5", provider: "Anthropic", contextK: 1000, inputIdrPer1M: 43680, outputIdrPer1M: 218400, type: "chat", popular: true, vision: true },
  { id: "claude-haiku-5-5", name: "Claude Haiku 5.5", provider: "Anthropic", contextK: 1000, inputIdrPer1M: 2184, outputIdrPer1M: 10920, type: "chat", long: { aboveK: 100, inputIdrPer1M: 10920, outputIdrPer1M: 54600 }, popular: true, vision: true },
  { id: "gpt-5.6-sol", name: "GPT-5.6 Sol", provider: "OpenAI", contextK: 922, inputIdrPer1M: 109200, outputIdrPer1M: 655200, type: "chat", long: { aboveK: 272, inputIdrPer1M: 174720, outputIdrPer1M: 655200 }, vision: true },
  { id: "gpt-5.6-terra", name: "GPT-5.6 Terra", provider: "OpenAI", contextK: 922, inputIdrPer1M: 43680, outputIdrPer1M: 262080, type: "chat", long: { aboveK: 272, inputIdrPer1M: 87360, outputIdrPer1M: 393120 }, popular: true, vision: true },
  { id: "gpt-6-luna", name: "GPT-6 Luna", provider: "OpenAI", contextK: 1050, inputIdrPer1M: 2184, outputIdrPer1M: 10920, type: "chat", long: { aboveK: 272, inputIdrPer1M: 4368, outputIdrPer1M: 16380 }, popular: true, reasoning: true },
  { id: "gemini/gemini-3.1-pro-preview", name: "Gemini 3.1 Pro (preview)", provider: "Google", contextK: 1048, inputIdrPer1M: 43680, outputIdrPer1M: 262080, type: "chat", long: { aboveK: 200, inputIdrPer1M: 87360, outputIdrPer1M: 393120 }, vision: true, reasoning: true },
  { id: "gemini/gemini-3.8-flash", name: "Gemini 3.8 Flash", provider: "Google", contextK: 1048, inputIdrPer1M: 16380, outputIdrPer1M: 81900, type: "chat", popular: true, vision: true },
  { id: "gemini/gemini-3.5-flash-lite", name: "Gemini 3.5 Flash Lite", provider: "Google", contextK: 1048, inputIdrPer1M: 6552, outputIdrPer1M: 54600, type: "chat", vision: true },
  { id: "deepseek-v4-flash", name: "DeepSeek V4 Flash", provider: "DeepSeek", contextK: 1000, inputIdrPer1M: 3276, outputIdrPer1M: 13104, type: "chat", popular: true, vision: true, reasoning: true },
  { id: "text-embedding-3-small", name: "Text Embedding 3 Small", provider: "OpenAI", contextK: 8, inputIdrPer1M: 437, outputIdrPer1M: null, type: "embedding" },
];
