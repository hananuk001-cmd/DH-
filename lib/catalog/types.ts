export const SIZES = ["S", "M", "L", "XL", "XXL"] as const;
export type Size = (typeof SIZES)[number];

export const CATEGORIES = [
  "t-shirts",
  "shirts",
  "jeans",
  "trousers",
  "jackets",
] as const;
export type CategorySlug = (typeof CATEGORIES)[number];

export type ProductColor = { name: string; hex: string };

export type ProductRecord = {
  _id?: string;
  slug: string;
  sku: string;
  name: string;
  description: string;
  details: string[];
  fabric: string;
  care: string;
  price: number;
  compareAtPrice?: number;
  images: { src: string; alt: string }[];
  sizes: Size[];
  colors: ProductColor[];
  category: CategorySlug;
  stock: number;
  isFeatured: boolean;
  isBestSeller: boolean;
  isNewArrival: boolean;
  isDemo: boolean;
  active: boolean;
};

export type CartItem = {
  lineId: string;
  productId: string;
  slug: string;
  sku: string;
  name: string;
  price: number;
  image: string;
  size: Size;
  color: string;
  quantity: number;
  stock: number;
  isDemo: boolean;
};

export function makeLineId(productId: string, size: string, color: string): string {
  return `${productId}__${size}__${color}`.toLowerCase();
}

export const FREE_SHIPPING_THRESHOLD = 2500;
export const FLAT_SHIPPING_FEE = 199;

export function computeShipping(subtotal: number): number {
  if (subtotal <= 0) return 0;
  return subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : FLAT_SHIPPING_FEE;
}
