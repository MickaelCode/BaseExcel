import type { Metadata } from "next";
import CategoryView from "@/components/course/CategoryView";
import JsonLd from "@/components/seo/JsonLd";
import { siteConfig } from "@/config/site";
import { getLessonsByCategory, vbaCategory } from "@/lib/curriculum";
import { buildAlternates, buildCategoryJsonLd } from "@/lib/seo";

const vbaTitle = "Cours VBA Excel et Macros";

export const metadata: Metadata = {
  title: vbaTitle,
  description: vbaCategory.description,
  keywords: [
    "cours VBA Excel",
    "apprendre VBA",
    "macros Excel",
    "éditeur VBA Alt F11",
    "boucles VBA",
    "fonctions personnalisées VBA",
    siteConfig.name,
  ],
  alternates: buildAlternates("/vba"),
  openGraph: {
    title: vbaTitle,
    description: vbaCategory.description,
    url: "/vba",
    siteName: siteConfig.name,
    locale: siteConfig.locale,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: vbaTitle,
    description: vbaCategory.description,
  },
};

export default function VbaCategoryPage() {
  const lessons = getLessonsByCategory("vba");
  return (
    <>
      <JsonLd data={buildCategoryJsonLd(vbaCategory, lessons)} />
      <CategoryView category={vbaCategory} lessons={lessons} />
    </>
  );
}
