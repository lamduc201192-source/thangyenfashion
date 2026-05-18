import { cn } from "@/lib/utils";
import type { ProductTag } from "@/data/products";

const tagStyles: Record<ProductTag, string> = {
  new: "bg-text-primary text-background",
  "sold-out": "bg-surface text-text-muted",
};

const tagLabels: Record<ProductTag, string> = {
  new: "NEW",
  "sold-out": "SOLD OUT",
};

type TagProps = {
  tag: ProductTag;
  className?: string;
};

export function Tag({ tag, className }: TagProps) {
  return (
    <span
      className={cn(
        "inline-block px-2 py-0.5 text-[10px] font-medium tracking-widest uppercase",
        tagStyles[tag],
        className
      )}
    >
      {tagLabels[tag]}
    </span>
  );
}
