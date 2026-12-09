import type { Metadata } from "next";
import CategoryView from "@/components/course/CategoryView";
import { getLessonsByCategory, vbaCategory } from "@/lib/curriculum";

export const metadata: Metadata = {
  title: "Cours VBA Excel et Macros",
  description: vbaCategory.description,
  alternates: {
    canonical: "/vba",
  },
  openGraph: {
    title: "Cours VBA Excel et Macros",
    description: vbaCategory.description,
    url: "/vba",
  },
};

export default function VbaCategoryPage() {
  const lessons = getLessonsByCategory("vba");
  return <CategoryView category={vbaCategory} lessons={lessons} />;
}
