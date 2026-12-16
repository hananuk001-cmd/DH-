import { CategoryPage } from "@/features/collections/category-page";
import { categoryMetadata } from "@/features/collections/category-metadata";
import { getMenCategory } from "@/features/collections/data/categories";

const category = getMenCategory("jackets")!;

export const metadata = categoryMetadata(category);

export default function JacketsPage() {
  return <CategoryPage category={category} />;
}
