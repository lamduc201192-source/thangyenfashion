import { PageWrapper } from "./PageWrapper";

export function Footer() {
  return (
    <footer className="border-t border-border mt-24 py-12">
      <PageWrapper className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <p className="text-[11px] font-medium tracking-widest uppercase">
          Thắng Yến
        </p>

        <div className="flex items-center gap-6">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[11px] tracking-widest uppercase text-text-muted hover:text-text-primary transition-colors duration-200"
          >
            Instagram
          </a>
          <a
            href="https://tiktok.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[11px] tracking-widest uppercase text-text-muted hover:text-text-primary transition-colors duration-200"
          >
            TikTok
          </a>
        </div>

        <p className="text-[11px] text-text-muted">
          © {new Date().getFullYear()} Thắng Yến. All rights reserved.
        </p>
      </PageWrapper>
    </footer>
  );
}
