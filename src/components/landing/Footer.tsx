import { Logo } from "@landing/components/ui/Logo";

export function Footer() {
  return (
    <footer className="flex flex-col items-start justify-between gap-4 px-6 py-8 md:flex-row md:items-center lg:px-24">
      <Logo />
      <p className="text-[14px] leading-5 text-fg-muted">
        Video data from Oriane · Made at the Design Hackathon
      </p>
      <p className="text-[14px] leading-5 text-fg-muted">
        © 2026 Natashh · Dubai
      </p>
    </footer>
  );
}
