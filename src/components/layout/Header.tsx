import Link from "next/link";
import { PageWrapper } from "./PageWrapper";

const NAV_LINKS = [
  { label: "Collection", href: "/" },
  { label: "About", href: "/about" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 h-14 bg-background border-b border-border">
      <PageWrapper className="h-full flex items-center justify-between">
        <Link
          href="/"
          className="text-[13px] font-semibold tracking-widest uppercase"
        >
          Thắng Yến
        </Link>

        <nav className="flex items-center gap-8">
          {NAV_LINKS.map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              className="text-[11px] font-medium tracking-widest uppercase text-text-muted hover:text-text-primary transition-colors duration-200"
            >
              {label}
            </Link>
          ))}
        </nav>
      </PageWrapper>
    </header>
  );
}
