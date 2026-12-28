import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import Hero from "@/components/sections/Hero";
import HowItWorks from "@/components/sections/HowItWorks";
import Why from "@/components/sections/Why";
import Pricing from "@/components/sections/Pricing";
import Integrations from "@/components/sections/Integrations";
import FAQ from "@/components/sections/FAQ";
import CTA from "@/components/sections/CTA";

// Title, description, dan preview link beranda memakai default di layout.tsx.
export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <Hero />
      <Reveal>
        <HowItWorks />
        <Why />
        <Pricing />
        <Integrations />
        <FAQ />
        <CTA />
      </Reveal>
    </>
  );
}
