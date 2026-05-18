"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { cn } from "@/lib/utils";
import { CATEGORIES, type ProductCategory } from "@/data/products";

export function CategoryFilter() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const current = (searchParams.get("category") ?? "all") as
    | ProductCategory
    | "all";

  function buildHref(value: ProductCategory | "all") {
    const params = new URLSearchParams(searchParams.toString());
    if (value === "all") {
      params.delete("category");
    } else {
      params.set("category", value);
    }
    const query = params.toString();
    return query ? `${pathname}?${query}` : pathname;
  }

  return (
    <nav className="flex items-center gap-6 overflow-x-auto">
      {CATEGORIES.map(({ label, value }) => (
        <Link
          key={value}
          href={buildHref(value)}
          className={cn(
            "text-[11px] font-medium tracking-widest uppercase whitespace-nowrap transition-colors duration-200",
            current === value
              ? "text-text-primary"
              : "text-text-muted hover:text-text-primary"
          )}
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}
