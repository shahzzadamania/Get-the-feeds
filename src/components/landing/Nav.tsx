import { ButtonLink } from "@landing/components/ui/Button";
import { Logo } from "@landing/components/ui/Logo";

const links = [
  { href: "#how-it-works", label: "How it works" },
  { href: "#team", label: "Your team" },
  { href: "#you-approve", label: "You approve" },
];

export function Nav() {
  return (
    <header className="flex items-center justify-between gap-6 px-6 py-6 lg:px-24">
      <Logo />
      <nav aria-label="Sections" className="hidden gap-8 md:flex">
        {links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            className="text-[15px] leading-5 font-medium whitespace-nowrap text-fg-secondary hover:text-fg"
          >
            {l.label}
          </a>
        ))}
      </nav>
      <ButtonLink href="/start" arrow>
        Try the preview
      </ButtonLink>
    </header>
  );
}
