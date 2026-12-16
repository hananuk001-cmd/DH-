import type { Metadata } from "next";

import { ChapterPage } from "@/features/collections/chapter-page";
import { getChapter } from "@/features/collections/data/chapters";

const chapter = getChapter("men")!;

export const metadata: Metadata = {
  title: `${chapter.name} — Chapter One`,
  description: chapter.description,
  alternates: { canonical: "/men" },
  openGraph: {
    title: `${chapter.name} — Chapter One | DH`,
    description: chapter.description,
    url: "/men",
  },
};

export default function MenPage() {
  return <ChapterPage chapter={chapter} />;
}
