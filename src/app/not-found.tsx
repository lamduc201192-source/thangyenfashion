import Link from "next/link";
import { PageWrapper } from "@/components/layout/PageWrapper";

export default function NotFound() {
  return (
    <PageWrapper className="py-24 flex flex-col gap-4">
      <p className="text-[11px] font-medium tracking-widest uppercase text-text-muted">
        404
      </p>
      <h1 className="text-2xl font-medium">Page not found</h1>
      <Link
        href="/"
        className="text-[13px] text-text-muted hover:text-text-primary transition-colors duration-200 underline underline-offset-4"
      >
        Back to collection
      </Link>
    </PageWrapper>
  );
}
