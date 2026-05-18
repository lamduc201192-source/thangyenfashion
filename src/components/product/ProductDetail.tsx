"use client";

import { useState } from "react";
import Image from "next/image";
import { Tag } from "@/components/ui/Tag";
import { Divider } from "@/components/ui/Divider";
import { formatPrice } from "@/lib/utils";
import { cn } from "@/lib/utils";
import type { Product } from "@/data/products";

type ProductDetailProps = {
  product: Product;
};

export function ProductDetail({ product }: ProductDetailProps) {
  const [activeImage, setActiveImage] = useState(0);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
      {/* Image gallery */}
      <div className="space-y-3">
        <div className="relative w-full aspect-[3/4] bg-surface overflow-hidden">
          <Image
            src={product.images[activeImage]}
            alt={product.name}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        {product.images.length > 1 && (
          <div className="flex gap-2">
            {product.images.map((src, i) => (
              <button
                key={i}
                onClick={() => setActiveImage(i)}
                className={cn(
                  "relative w-16 aspect-[3/4] bg-surface overflow-hidden transition-opacity duration-200",
                  activeImage === i ? "opacity-100" : "opacity-40 hover:opacity-70"
                )}
                aria-label={`View image ${i + 1}`}
              >
                <Image
                  src={src}
                  alt={`${product.name} view ${i + 1}`}
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Product info */}
      <div className="flex flex-col gap-6 md:pt-4">
        <div className="space-y-2">
          {product.tags && product.tags.length > 0 && (
            <div className="flex gap-2">
              {product.tags.map((tag) => (
                <Tag key={tag} tag={tag} />
              ))}
            </div>
          )}
          <h1 className="text-2xl font-medium leading-tight">{product.name}</h1>
          {product.price != null && (
            <p className="text-[15px] text-text-muted">
              {formatPrice(product.price)}
            </p>
          )}
        </div>

        <Divider />

        {product.description && (
          <p className="text-[14px] text-text-muted leading-relaxed">
            {product.description}
          </p>
        )}

        <Divider />

        <div className="space-y-2">
          <p className="text-[11px] font-medium tracking-widest uppercase text-text-muted">
            Category
          </p>
          <p className="text-[13px] capitalize">{product.category}</p>
        </div>
      </div>
    </div>
  );
}
