"use client";

import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ThemeToggle() {
  const toggle = () => {
    const dark = document.documentElement.classList.toggle("dark");
    // Storage bisa diblokir browser; tema tetap berganti untuk halaman ini.
    try { localStorage.theme = dark ? "dark" : "light"; } catch {}
  };
  return (
    <Button variant="outline" size="icon" className="size-10 bg-transparent hover:border-brand" onClick={toggle} aria-label="Ganti tema terang/gelap">
      <Sun className="hidden size-5 dark:block" aria-hidden />
      <Moon className="size-5 dark:hidden" aria-hidden />
    </Button>
  );
}
