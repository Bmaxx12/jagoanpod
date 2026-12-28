import type { Metadata } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import Navbar from "@/components/layout/Navbar";
import { SITE_URL } from "@/lib/config";
import { openGraph } from "@/lib/metadata";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"] });
const jetbrains = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"] });

const title = "Jagoanpod — API AI Bayar QRIS Rupiah";
const description =
  "Satu API key untuk Claude, GPT, Gemini, dan DeepSeek. Top-up QRIS mulai Rp10.000, langsung pakai di Cursor dan Claude Code.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: "%s — Jagoanpod" },
  description,
  verification: { google: "gkBnXvPcJs8yAysS5QjJiBDvaW7pEsdJ7Y6fLZui3MM" }, // Google Search Console
  openGraph: openGraph(title, description),
  twitter: { card: "summary_large_image" },
};

// Default gelap (class `dark` di <html>). Dilepas sebelum paint kalau user memilih terang lewat toggle.
const themeScript = `try{if(localStorage.theme==="light")document.documentElement.classList.remove("dark")}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" suppressHydrationWarning className={`dark ${jakarta.variable} ${jetbrains.variable} h-full antialiased`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {/* Slot analytics: taruh script analytics di sini nanti. */}
      </head>
      <body className="flex min-h-full flex-col sm:text-[17px]">
        <a
          href="#konten"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:font-semibold focus:text-primary-foreground"
        >
          Lewati ke konten
        </a>
        <Navbar />
        <main id="konten" tabIndex={-1} className="flex flex-1 flex-col outline-none">
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
