import "server-only";
import { connectToDatabase } from "@/lib/db/connect";
import { ProductModel } from "@/lib/models/product";
import { DEMO_PRODUCTS } from "@/lib/catalog/demo-products";
import type { CategorySlug, ProductRecord } from "@/lib/catalog/types";

function hasDb() {
  return Boolean(process.env.MONGODB_URI);
}

export async function getAllProducts(): Promise<ProductRecord[]> {
  if (!hasDb()) return DEMO_PRODUCTS;
  await connectToDatabase();
  const docs = await ProductModel.find({ active: true }).sort({ createdAt: -1 }).lean();
  return docs.map(mapDoc);
}

export async function getProductBySlug(slug: string): Promise<ProductRecord | null> {
  if (!hasDb()) return DEMO_PRODUCTS.find((p) => p.slug === slug) ?? null;
  await connectToDatabase();
  const doc = await ProductModel.findOne({ slug, active: true }).lean();
  return doc ? mapDoc(doc) : null;
}

export async function getProductsByCategory(category: string): Promise<ProductRecord[]> {
  if (!hasDb()) return DEMO_PRODUCTS.filter((p) => p.category === category);
  await connectToDatabase();
  const docs = await ProductModel.find({ category: category as CategorySlug, active: true }).sort({ isFeatured: -1, createdAt: -1 }).lean();
  return docs.map(mapDoc);
}

export async function getFeaturedProducts(limit = 4): Promise<ProductRecord[]> {
  if (!hasDb()) return DEMO_PRODUCTS.filter((p) => p.isFeatured).slice(0, limit);
  await connectToDatabase();
  const docs = await ProductModel.find({ active: true, isFeatured: true }).sort({ createdAt: -1 }).limit(limit).lean();
  return docs.map(mapDoc);
}

export async function getBestSellers(limit = 4): Promise<ProductRecord[]> {
  if (!hasDb()) return DEMO_PRODUCTS.filter((p) => p.isBestSeller).slice(0, limit);
  await connectToDatabase();
  const docs = await ProductModel.find({ active: true, isBestSeller: true }).sort({ createdAt: -1 }).limit(limit).lean();
  return docs.map(mapDoc);
}

export async function getNewArrivals(limit = 8): Promise<ProductRecord[]> {
  if (!hasDb()) return DEMO_PRODUCTS.filter((p) => p.isNewArrival).slice(0, limit);
  await connectToDatabase();
  const docs = await ProductModel.find({ active: true, isNewArrival: true }).sort({ createdAt: -1 }).limit(limit).lean();
  return docs.map(mapDoc);
}

export async function getRelatedProducts(category: string, excludeSlug: string, limit = 4): Promise<ProductRecord[]> {
  if (!hasDb()) return DEMO_PRODUCTS.filter((p) => p.category === category && p.slug !== excludeSlug).slice(0, limit);
  await connectToDatabase();
  const docs = await ProductModel.find({ category: category as CategorySlug, active: true, slug: { $ne: excludeSlug } }).limit(limit).lean();
  return docs.map(mapDoc);
}

export async function getProductsByIds(ids: string[]): Promise<ProductRecord[]> {
  if (!hasDb()) return DEMO_PRODUCTS.filter((p) => ids.includes(p.slug) || ids.includes(p.sku));
  await connectToDatabase();
  const docs = await ProductModel.find({ _id: { $in: ids }, active: true }).lean();
  return docs.map(mapDoc);
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mapDoc(doc: any): ProductRecord {
  return {
    _id: String(doc._id),
    slug: doc.slug,
    sku: doc.sku,
    name: doc.name,
    description: doc.description,
    details: doc.details ?? [],
    fabric: doc.fabric ?? "",
    care: doc.care ?? "",
    price: doc.price,
    compareAtPrice: doc.compareAtPrice ?? undefined,
    images: doc.images ?? [],
    sizes: doc.sizes ?? [],
    colors: doc.colors ?? [],
    category: doc.category,
    stock: doc.stock ?? 0,
    isFeatured: Boolean(doc.isFeatured),
    isBestSeller: Boolean(doc.isBestSeller),
    isNewArrival: Boolean(doc.isNewArrival),
    isDemo: Boolean(doc.isDemo),
    active: Boolean(doc.active),
  };
}
