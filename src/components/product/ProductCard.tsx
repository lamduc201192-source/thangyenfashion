import Link from "next/link";
import { ProductImage } from "./ProductImage";
import { Tag } from "@/components/ui/Tag";
import { formatPrice } from "@/lib/utils";
import type { Product } from "@/data/products";

type ProductCardProps = {
  product: Product;
  priority?: boolean;
};

export function ProductCard({ product, priority = false }: ProductCardProps) {
  return (
    <Link
      href={`/item/${product.slug}`}
      className="group block"
      aria-label={product.name}
    >
      <div className="relative overflow-hidden">
        <ProductImage
          src={product.images[0]}
          alt={`${product.name}`}
          priority={priority}
          className="transition-transform duration-300 ease-out group-hover:scale-[1.02]"
        />
        {product.tags && product.tags.length > 0 && (
          <div className="absolute top-3 left-3 flex flex-col gap-1">
            {product.tags.map((tag) => (
              <Tag key={tag} tag={tag} />
            ))}
          </div>
        )}
      </div>

      <div className="mt-3 flex items-start justify-between gap-2">
        <p className="text-[13px] font-medium text-text-primary leading-tight">
          {product.name}
        </p>
        {product.price != null && (
          <p className="text-[13px] text-text-muted shrink-0">
            {formatPrice(product.price)}
          </p>
        )}
      </div>
    </Link>
  );
}
