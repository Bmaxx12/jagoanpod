import Hero from "@/components/sections/Hero";
import HowItWorks from "@/components/sections/HowItWorks";
import Why from "@/components/sections/Why";
import Pricing from "@/components/sections/Pricing";
import Integrations from "@/components/sections/Integrations";
import FAQ from "@/components/sections/FAQ";
import CTA from "@/components/sections/CTA";

export default function Home() {
  return (
    <>
      <Hero />
      <HowItWorks />
      <Why />
      <Pricing />
      <Integrations />
      <FAQ />
      <CTA />
    </>
  );
}
