import { FinalCta } from "@/components/landing/FinalCta";
import { Footer } from "@/components/landing/Footer";
import { Glows } from "@/components/landing/Glows";
import { Hero } from "@/components/landing/Hero";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { Nav } from "@/components/landing/Nav";
import { Proof } from "@/components/landing/Proof";
import { Team } from "@/components/landing/Team";
import { YouApprove } from "@/components/landing/YouApprove";

/**
 * Marketing landing page = the app's home route ("/"). Built from Figma frame 13651:7734
 * ("Home — Desktop 1440", file 7oVD5QPlj46AxFd2AF37SG). Every CTA leads to /start (screen S1).
 * Mobile layouts were not designed; the stacking below is a basic fallback, not a design.
 */
export default function HomePage() {
  return (
    <div className="relative overflow-x-clip bg-canvas">
      <Glows />
      <div className="relative mx-auto flex w-full max-w-[1440px] flex-col">
        <Nav />
        <main>
          <Hero />
          <Proof />
          <HowItWorks />
          <Team />
          <YouApprove />
          <FinalCta />
        </main>
        <Footer />
      </div>
    </div>
  );
}
