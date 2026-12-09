import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/course/Breadcrumb";
import CourseSidebar from "@/components/course/CourseSidebar";
import JsonLd from "@/components/seo/JsonLd";
import { siteConfig } from "@/config/site";
import {
  excelCategories,
  getCategoryHref,
  getLessonHref,
  getLessonsByCategory,
  vbaCategory,
} from "@/lib/curriculum";
import { buildAlternates, buildCatalogJsonLd } from "@/lib/seo";

const catalogTitle = "Cours Excel gratuit — Catalogue complet";
const catalogDescription =
  "Programme complet des cours Excel gratuits et illustrés : bases, bordures, formats, recopie incrémentée, formules, fonctions, tableaux, graphiques, TCD et VBA.";

export const metadata: Metadata = {
  title: catalogTitle,
  description: catalogDescription,
  keywords: [
    "catalogue cours Excel",
    "formation Excel complète gratuite",
    "programme Excel débutant à avancé",
    "fonctions Excel",
    "tableau croisé dynamique",
    "cours VBA",
  ],
  alternates: buildAlternates("/cours-excel"),
  openGraph: {
    title: catalogTitle,
    description: catalogDescription,
    url: "/cours-excel",
    siteName: siteConfig.name,
    locale: siteConfig.locale,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: catalogTitle,
    description: catalogDescription,
  },
};

export default function AllCoursesPage() {
  const vbaLessons = getLessonsByCategory("vba");

  return (
    <div className="max-w-[1120px] mx-auto px-4 sm:px-6 py-8 sm:py-10">
      <JsonLd data={buildCatalogJsonLd()} />
      <div className="flex flex-col lg:flex-row lg:items-start gap-8 lg:gap-10">
        <div className="min-w-0 flex-1 max-w-[780px]">
          <Breadcrumb
            items={[
              { label: "Accueil", href: "/" },
              { label: "Cours Excel" },
            ]}
          />

          <header className="pb-6 border-b border-excel-border">
            <h1 className="text-[28px] sm:text-[36px] font-bold tracking-tight text-excel-text leading-[1.2]">
              Cours Excel gratuit
            </h1>
            <p className="mt-3 text-[16px] sm:text-[16.5px] text-excel-text-secondary leading-[1.65]">
              Ce programme permet d&apos;apprendre Microsoft Excel en partant de
              zéro. Chaque chapitre rassemble des leçons illustrées par des
              tableaux concrets et des manipulations étape par étape.
            </p>
          </header>

          {/* Grille 2 colonnes des chapitres numérotés façon Excel-Pratique */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-8">
            {excelCategories.map((category) => {
              const lessons = getLessonsByCategory(category.slug);
              return (
                <section
                  key={category.slug}
                  aria-labelledby={`cat-${category.slug}`}
                  className="pb-5 border-b border-excel-border"
                >
                  <p className="text-[12.5px] font-semibold uppercase tracking-wide text-excel-text-secondary">
                    Chapitre {category.order} · {category.level}
                  </p>
                  <h2
                    id={`cat-${category.slug}`}
                    className="mt-0.5 text-[17px] font-bold uppercase tracking-wide text-excel-green"
                  >
                    <Link
                      href={getCategoryHref(category)}
                      className="hover:underline"
                    >
                      {category.title}
                    </Link>
                  </h2>

                  <ul className="mt-3 space-y-2 text-[15px] list-disc pl-5 text-excel-green">
                    {lessons.map((lesson) => (
                      <li key={lesson.slug}>
                        <Link
                          href={getLessonHref(lesson)}
                          className="text-excel-text hover:text-excel-green hover:underline leading-snug"
                        >
                          {lesson.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </section>
              );
            })}
          </div>

          {/* Section VBA distincte en bas du catalogue */}
          <section
            aria-labelledby="cat-vba"
            className="mt-8 p-5 rounded-sm bg-excel-bg-secondary border border-excel-border"
          >
            <p className="text-[12.5px] font-semibold uppercase tracking-wide text-excel-text-secondary">
              Automatisation · Niveau {vbaCategory.level}
            </p>
            <h2
              id="cat-vba"
              className="mt-0.5 text-[17px] font-bold uppercase tracking-wide text-excel-green"
            >
              <Link href="/vba" className="hover:underline">
                {vbaCategory.title}
              </Link>
            </h2>
            <p className="mt-1.5 text-[14.5px] text-excel-text-secondary">
              {vbaCategory.description}
            </p>
            <ul className="mt-3 space-y-1.5 text-[15px] list-disc pl-5 text-excel-green">
              {vbaLessons.map((lesson) => (
                <li key={lesson.slug}>
                  <Link
                    href={getLessonHref(lesson)}
                    className="text-excel-text hover:text-excel-green hover:underline"
                  >
                    {lesson.title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="w-full lg:w-[270px] shrink-0">
          <CourseSidebar mode="excel" />
        </div>
      </div>
    </div>
  );
}
