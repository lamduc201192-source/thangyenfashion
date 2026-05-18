export type ProductCategory = "tops" | "bottoms" | "outerwear" | "accessories";
export type ProductTag = "new" | "sold-out";

export type Product = {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  images: string[];
  description?: string;
  price?: number;
  tags?: ProductTag[];
  featured?: boolean;
};

export const CATEGORIES: { label: string; value: ProductCategory | "all" }[] =
  [
    { label: "Tất cả", value: "all" },
    { label: "Áo", value: "tops" },
    { label: "Quần", value: "bottoms" },
    { label: "Áo khoác", value: "outerwear" },
    { label: "Phụ kiện", value: "accessories" },
  ];

export const products: Product[] = [
  {
    id: "1",
    slug: "oversized-logo-hoodie",
    name: "Oversized Logo Hoodie",
    category: "tops",
    images: ["/images/products/product1.jpg"],
    price: 450000,
    featured: true,
  },
  {
    id: "2",
    slug: "graphic-tee-vol-1",
    name: "Graphic Tee Vol.1",
    category: "tops",
    images: ["/images/products/product2.png"],
    price: 250000,
    featured: true,
  },
  {
    id: "3",
    slug: "wide-leg-cargo-pants",
    name: "Wide Leg Cargo Pants",
    category: "bottoms",
    images: ["/images/products/product3.png"],
    price: 350000,
    featured: true,
  },
  {
    id: "4",
    slug: "coach-jacket",
    name: "Coach Jacket",
    category: "outerwear",
    images: ["/images/products/product4.png"],
    price: 550000,
  },
  {
    id: "5",
    slug: "relaxed-shorts",
    name: "Relaxed Shorts",
    category: "bottoms",
    images: ["/images/products/product5.png"],
    price: 180000,
  },
  {
    id: "6",
    slug: "bucket-hat",
    name: "Bucket Hat",
    category: "accessories",
    images: ["/images/products/product6.png"],
    price: 150000,
  },
  {
    id: "7",
    slug: "zip-up-hoodie",
    name: "Zip-Up Hoodie",
    category: "tops",
    images: ["/images/products/product7.png"],
    price: 480000,
  },
  {
    id: "8",
    slug: "nylon-track-pants",
    name: "Nylon Track Pants",
    category: "bottoms",
    images: ["/images/products/product8.png"],
    price: 320000,
  },
  {
    id: "9",
    slug: "puffer-vest",
    name: "Puffer Vest",
    category: "outerwear",
    images: ["/images/products/product9.png"],
    price: 420000,
  },
  {
    id: "10",
    slug: "canvas-tote",
    name: "Canvas Tote",
    category: "accessories",
    images: ["/images/products/product10.png"],
    price: 120000,
  },
  {
    id: "11",
    slug: "striped-long-sleeve",
    name: "Striped Long Sleeve",
    category: "tops",
    images: ["/images/products/product11.png"],
    price: 280000,
  },
  {
    id: "12",
    slug: "denim-shorts",
    name: "Denim Shorts",
    category: "bottoms",
    images: ["/images/products/product12.png"],
    price: 220000,
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(
  category: ProductCategory | "all"
): Product[] {
  if (category === "all") return products;
  return products.filter((p) => p.category === category);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}
