import type { Metadata } from "next";

import type { MenCategory } from "@/features/collections/data/categories";

export function categoryMetadata(category: MenCategory): Metadata {
  return {
    title: `${category.name} — Men's Chapter One`,
    description: category.description,
    alternates: { canonical: `/men/${category.slug}` },
    openGraph: {
      title: `${category.name} | DH — Desire Harmony`,
      description: category.description,
      url: `/men/${category.slug}`,
    },
  };
}
