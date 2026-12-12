import Link from "next/link";
import { Logo } from "@/components/ui/Logo";

/**
 * PLACEHOLDER for screen S1 (Onboarding). Every "Try the preview" button on the landing page leads here.
 * Devin: replace this with the real S1 flow from the Figma frames (docs/16-devin-master-brief.md, section 7.1,
 * renders in design/screens/s1-*.webp). Keep the route at /start.
 */
export default function StartPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-[1440px] flex-col px-6 py-6 lg:px-24">
      <header>
        <Logo />
      </header>
      <div className="flex flex-1 flex-col items-start justify-center gap-6">
        <p className="text-[11px] leading-[14px] font-semibold tracking-[1.32px] text-fg-accent uppercase">Coming next · S1 Onboarding</p>
        <h1 className="max-w-[760px] font-display text-[44px] leading-[1.05] font-medium tracking-[-1.5px] text-fg lg:text-[60px] lg:leading-[60px]">
          The preview starts here.
        </h1>
        <p className="max-w-[600px] text-[20px] leading-[30px] tracking-[-0.1px] text-fg-secondary">
          This screen is a placeholder. The onboarding flow is designed in Figma and still has to be built.
        </p>
        <Link href="/" className="text-[15px] leading-5 font-medium text-fg-accent hover:underline">
          ← Back to the home page
        </Link>
      </div>
    </main>
  );
}
