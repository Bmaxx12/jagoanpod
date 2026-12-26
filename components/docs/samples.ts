import { ANTHROPIC_BASE_URL, API_BASE_URL } from "@/lib/config";
import type { Sample } from "./CodeTabs";

export const quickstart: Sample[] = [
  { sdk: "OpenAI SDK", lang: "Python", code: `# pip install openai
import os
from openai import OpenAI

client = OpenAI(
    base_url="${API_BASE_URL}",
    api_key=os.environ["JAGOANPOD_API_KEY"],
)

response = client.chat.completions.create(
    model="claude-sonnet-5-5",
    messages=[{"role": "user", "content": "Halo!"}],
)

print(response.choices[0].message.content)` },
  { sdk: "OpenAI SDK", lang: "JavaScript", code: `// npm install openai
import OpenAI from "openai";

const client = new OpenAI({
  baseURL: "${API_BASE_URL}",
  apiKey: process.env.JAGOANPOD_API_KEY,
});

const response = await client.chat.completions.create({
  model: "claude-sonnet-5-5",
  messages: [{ role: "user", content: "Halo!" }],
});

console.log(response.choices[0].message.content);` },
  { sdk: "OpenAI SDK", lang: "cURL", code: `curl ${API_BASE_URL}/chat/completions \\
  -H "Authorization: Bearer $JAGOANPOD_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "claude-sonnet-5-5",
    "messages": [{"role": "user", "content": "Halo!"}]
  }'` },
  { sdk: "Anthropic SDK", lang: "Python", code: `# pip install anthropic
import os
import anthropic

client = anthropic.Anthropic(
    base_url="${ANTHROPIC_BASE_URL}",  # tanpa /v1
    api_key=os.environ["JAGOANPOD_API_KEY"],
)

message = client.messages.create(
    model="claude-sonnet-5-5",
    max_tokens=1024,
    messages=[{"role": "user", "content": "Halo!"}],
)

print(message.content[0].text)` },
  { sdk: "Anthropic SDK", lang: "JavaScript", code: `// npm install @anthropic-ai/sdk
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  baseURL: "${ANTHROPIC_BASE_URL}", // tanpa /v1
  apiKey: process.env.JAGOANPOD_API_KEY,
});

const message = await client.messages.create({
  model: "claude-sonnet-5-5",
  max_tokens: 1024,
  messages: [{ role: "user", content: "Halo!" }],
});

console.log(message.content[0].text);` },
  { sdk: "Anthropic SDK", lang: "cURL", code: `curl ${ANTHROPIC_BASE_URL}/v1/messages \\
  -H "x-api-key: $JAGOANPOD_API_KEY" \\
  -H "anthropic-version: 2023-06-01" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "claude-sonnet-5-5",
    "max_tokens": 1024,
    "messages": [{"role": "user", "content": "Halo!"}]
  }'` },
];

export const setKey: Sample[] = [
  { sdk: "API key", lang: "macOS / Linux", code: `export JAGOANPOD_API_KEY="sk-..."` },
  { sdk: "API key", lang: "Windows PowerShell", code: `$env:JAGOANPOD_API_KEY="sk-..."` },
];

export const authHeaders = `# Format OpenAI
Authorization: Bearer sk-...

# Format Anthropic
x-api-key: sk-...`;

export const listModels = `curl ${API_BASE_URL}/models`;

export const chat = `response = client.chat.completions.create(
    model="gpt-5.6-terra",
    messages=[
        {"role": "system", "content": "Jawab singkat dalam Bahasa Indonesia."},
        {"role": "user", "content": "Apa bedanya let dan const?"},
    ],
)`;

export const image = `response = client.chat.completions.create(
    model="claude-sonnet-5-5",
    messages=[{
        "role": "user",
        "content": [
            {"type": "text", "text": "Apa isi gambar ini?"},
            {"type": "image_url", "image_url": {"url": "data:image/png;base64,..."}},
        ],
    }],
)`;

export const responses = `response = client.responses.create(
    model="gpt-5.6-terra",
    input="Ringkas teks ini dalam 3 poin: ...",
)

print(response.output_text)`;

export const countTokens = `count = client.messages.count_tokens(
    model="claude-sonnet-5-5",
    messages=[{"role": "user", "content": "Halo!"}],
)

print(count.input_tokens)`;

export const streaming = `stream = client.chat.completions.create(
    model="claude-sonnet-5-5",
    messages=[{"role": "user", "content": "Hitung 1 sampai 10"}],
    stream=True,
)

for chunk in stream:
    if chunk.choices and chunk.choices[0].delta.content:
        print(chunk.choices[0].delta.content, end="", flush=True)`;

export const claudeCode: Sample[] = [
  { sdk: "Claude Code", lang: "macOS / Linux", code: `export ANTHROPIC_BASE_URL="${ANTHROPIC_BASE_URL}"
export ANTHROPIC_AUTH_TOKEN="sk-..."
export ANTHROPIC_MODEL="claude-sonnet-5-5"
export ANTHROPIC_DEFAULT_HAIKU_MODEL="claude-haiku-5-5"
claude` },
  { sdk: "Claude Code", lang: "Windows PowerShell", code: `$env:ANTHROPIC_BASE_URL="${ANTHROPIC_BASE_URL}"
$env:ANTHROPIC_AUTH_TOKEN="sk-..."
$env:ANTHROPIC_MODEL="claude-sonnet-5-5"
$env:ANTHROPIC_DEFAULT_HAIKU_MODEL="claude-haiku-5-5"
claude` },
  { sdk: "Claude Code", lang: "settings.json", code: `{
  "env": {
    "ANTHROPIC_BASE_URL": "${ANTHROPIC_BASE_URL}",
    "ANTHROPIC_AUTH_TOKEN": "sk-...",
    "ANTHROPIC_MODEL": "claude-sonnet-5-5",
    "ANTHROPIC_DEFAULT_HAIKU_MODEL": "claude-haiku-5-5"
  }
}` },
];

export const cline = `API Provider: OpenAI Compatible
Base URL:     ${API_BASE_URL}
API Key:      sk-...
Model ID:     claude-sonnet-5-5`;

export const continueYaml = `models:
  - name: Jagoanpod
    provider: openai
    model: claude-sonnet-5-5
    apiBase: ${API_BASE_URL}
    apiKey: sk-...`;

export const errorBody = `{
  "error": {
    "message": "invalid API key",
    "type": "authentication_error",
    "code": 401
  }
}`;
