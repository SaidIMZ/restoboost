import Navbar from "@/components/sections/Navbar";
import UrgencyBar from "@/components/sections/UrgencyBar";
import Hero from "@/components/sections/Hero";
import SocialProof from "@/components/sections/SocialProof";
import LogoBar from "@/components/sections/LogoBar";
import Benefits from "@/components/sections/Benefits";
import Problem from "@/components/sections/Problem";
import BeforeAfter from "@/components/sections/BeforeAfter";
import Portfolio from "@/components/sections/Portfolio";
import HowItWorks from "@/components/sections/HowItWorks";
import RoiCalculator from "@/components/sections/RoiCalculator";
import VideoTestimonial from "@/components/sections/VideoTestimonial";
import Testimonials from "@/components/sections/Testimonials";
import Guarantees from "@/components/sections/Guarantees";
import Comparison from "@/components/sections/Comparison";
import Pricing from "@/components/sections/Pricing";
import FAQ from "@/components/sections/FAQ";
import FinalCTA from "@/components/sections/FinalCTA";
import StickyCtaBar from "@/components/ui/StickyCtaBar";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import ConversionToast from "@/components/ui/ConversionToast";
import CookieBanner from "@/components/ui/CookieBanner";
import ScrollProgress from "@/components/ui/ScrollProgress";

export default function Home() {
  return (
    <main>
      <ScrollProgress />
      <Navbar />
      <UrgencyBar />
      <Hero />
      <SocialProof />
      <LogoBar />
      <Benefits />
      <Problem />
      <BeforeAfter />
      <Portfolio />
      <HowItWorks />
      <RoiCalculator />
      <VideoTestimonial />
      <Testimonials />
      <Guarantees />
      <Comparison />
      <Pricing />
      <FAQ />
      <FinalCTA />

      {/* Floating UI elements */}
      <StickyCtaBar />
      <WhatsAppButton />
      <ConversionToast />
      <CookieBanner />
    </main>
  );
}
