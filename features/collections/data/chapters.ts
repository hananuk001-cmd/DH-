export type ChapterSlug = "men";

export type Silhouette = {
  name: string;
  description: string;
  material: string;
};

export type Chapter = {
  slug: ChapterSlug;
  index: string;
  name: string;
  season: string;
  headline: string;
  intro: string;
  description: string;
  keywords: string[];
  silhouettes: Silhouette[];
  palette: { name: string; hex: string }[];
  note: string;
};

/**
 * Editorial chapter content. In Phase 3 this is joined by catalogue data
 * from MongoDB; until then the men's chapter is presented as a truthful
 * preview. DH is a men's-only house, so this is the single public chapter.
 */
export const chapters: Chapter[] = [
  {
    slug: "men",
    index: "01",
    name: "Men",
    season: "Chapter One · 2026",
    headline: "Structure, without noise.",
    intro:
      "A softer interpretation of tailoring. Clean lines, natural cloth and room to breathe — clothes that feel as considered as they look.",
    description:
      "Unstructured jackets, silk-cotton shirting and trousers with presence. Nothing surplus, nothing missing.",
    keywords: [
      "men",
      "menswear",
      "tailoring",
      "shirts",
      "jackets",
      "trousers",
      "cotton",
      "wool",
    ],
    silhouettes: [
      {
        name: "The Unstructured Jacket",
        description:
          "Tailoring without the armour. A light canvas, a natural shoulder and a line that follows the body.",
        material: "Wool–cotton",
      },
      {
        name: "The Silk-Cotton Shirt",
        description:
          "A quiet sheen and an easy collar, cut generously through the body.",
        material: "Silk–cotton",
      },
      {
        name: "The Pleated Trouser",
        description:
          "A single forward pleat, a full leg and a clean finish at the ankle.",
        material: "Cotton twill",
      },
      {
        name: "The Long Coat",
        description:
          "An unlined coat with weight and calm — designed for the in-between months.",
        material: "Wool–linen",
      },
    ],
    palette: [
      { name: "Black", hex: "#171717" },
      { name: "Graphite", hex: "#555555" },
      { name: "Silver", hex: "#B8B8B8" },
      { name: "Chalk", hex: "#FFFFFF" },
    ],
    note: "Made in limited runs. Natural and responsibly sourced fibres.",
  },
];

export function getChapter(slug: string): Chapter | undefined {
  return chapters.find((chapter) => chapter.slug === slug);
}
