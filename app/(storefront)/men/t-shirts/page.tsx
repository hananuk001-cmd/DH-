import { CategoryPage } from "@/features/collections/category-page";
import { categoryMetadata } from "@/features/collections/category-metadata";
import { getMenCategory } from "@/features/collections/data/categories";

const category = getMenCategory("t-shirts")!;

export const metadata = categoryMetadata(category);

export default function TShirtsPage() {
  return <CategoryPage category={category} />;
}
