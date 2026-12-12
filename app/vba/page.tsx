import type { Metadata } from "next";
import CategoryView from "@/components/course/CategoryView";
import JsonLd from "@/components/seo/JsonLd";
import { siteConfig } from "@/config/site";
import { getLessonsByCategory, vbaCategory } from "@/lib/curriculum";
import { buildCategoryJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Cours VBA Excel et Macros",
  description: vbaCategory.description,
  path: "/vba",
  ogImageAlt: `Cours VBA Excel et Macros gratuits — ${siteConfig.name}`,
});

export default function VbaCategoryPage() {
  const lessons = getLessonsByCategory("vba");
  return (
    <>
      <JsonLd data={buildCategoryJsonLd(vbaCategory, lessons)} />
      <CategoryView category={vbaCategory} lessons={lessons} />
    </>
  );
}
