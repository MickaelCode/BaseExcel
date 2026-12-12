import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/seo/JsonLd";
import { ExcelSheetBoard } from "@/components/excel/ExcelSheetDemo";
import { siteConfig } from "@/config/site";
import {
  excelCategories,
  excelFunctionShortcuts,
  getCategoryHref,
  getLessonHref,
  getLessonsByCategory,
} from "@/lib/curriculum";
import { getCompactSheetForDemo } from "@/lib/category-previews";
import { buildHomeJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Excel : cours, formules et tutoriels pratiques",
  absoluteTitle: `Excel : cours, formules et tutoriels pratiques | ${siteConfig.name}`,
  description:
    "Apprenez Excel avec des cours pratiques, des formules expliquées, des exemples de feuilles de calcul, des graphiques, des TCD et des tutoriels VBA progressifs.",
  path: "/",
  ogImageAlt: `${siteConfig.name} — Cours Excel gratuits, formules expliquées et tutoriels VBA`,
});

export default function HomePage() {
  const beginnerBases = getLessonsByCategory("bases");
  const beginnerFormulas = getLessonsByCategory("formules");
  const vbaLessons = getLessonsByCategory("vba");

  const homePreviews = [
    {
      label: "Formules · Débutant",
      title: "Bon de commande dynamique (=B2*C2)",
      href: "/cours-excel/formules/premieres-formules",
      preview: getCompactSheetForDemo("formules-bon-commande-panier"),
    },
    {
      label: "Recherche · Moderne",
      title: "Retrouver un prix avec RECHERCHEX",
      href: "/cours-excel/fonctions-recherche/recherchex",
      preview: getCompactSheetForDemo("recherche-recherchex-complet"),
    },
    {
      label: "Analyse · Avancé",
      title: "Synthèse par Tableau Croisé Dynamique",
      href: "/cours-excel/analyse-de-donnees/tableaux-croises-dynamiques",
      preview: getCompactSheetForDemo("tcd-source-vers-synthese"),
    },
  ];

  return (
    <div className="max-w-[1120px] mx-auto px-4 sm:px-6 py-8 sm:py-10">
      <JsonLd data={buildHomeJsonLd()} />
      {/* En-tête pédagogique sobre et direct */}
      <header className="pb-6 border-b border-excel-border max-w-[780px]">
        <h1 className="text-[28px] sm:text-[36px] font-bold tracking-tight text-excel-text leading-[1.2]">
          Cours Excel et VBA gratuits
        </h1>
        <p className="mt-2.5 text-[16px] sm:text-[16.5px] text-excel-text-secondary leading-[1.65]">
          Apprenez Microsoft Excel pas à pas grâce à des leçons illustrées, des
          tableaux d&apos;exemples concrets et des explications claires sur les
          formules, les tableaux croisés dynamiques et le langage VBA.
        </p>
      </header>

      {/* Trois blocs structurés façon sommaire direct (Cours Excel / Débuter / Cours VBA) */}
      <section
        aria-label="Accès direct aux formations"
        className="mt-7 grid grid-cols-1 md:grid-cols-3 gap-5"
      >
        {/* Bloc 1 : Cours Excel (toutes les rubriques) */}
        <div className="bg-excel-bg-secondary border border-excel-border rounded-sm p-5">
          <h2 className="text-[15px] font-bold uppercase tracking-wide text-excel-green pb-2 border-b border-excel-border">
            <Link href="/cours-excel" className="hover:underline">
              Cours Excel
            </Link>
          </h2>
          <ol className="mt-3 space-y-2 text-[15px]">
            {excelCategories.map((category) => (
              <li key={category.slug} className="flex items-baseline gap-2">
                <span className="text-[13px] font-mono text-excel-text-secondary shrink-0">
                  {category.order}.
                </span>
                <Link
                  href={getCategoryHref(category)}
                  className="text-excel-text hover:text-excel-green hover:underline leading-snug"
                >
                  {category.title}
                </Link>
              </li>
            ))}
          </ol>
          <div className="mt-4 pt-3 border-t border-excel-border">
            <Link
              href="/cours-excel"
              className="text-[14px] font-semibold text-excel-green hover:text-excel-green-dark hover:underline"
            >
              Voir tout le programme Excel →
            </Link>
          </div>
        </div>

        {/* Bloc 2 : Parcours Débutant (accès direct aux premières leçons) */}
        <div className="bg-excel-bg-secondary border border-excel-border rounded-sm p-5">
          <h2 className="text-[15px] font-bold uppercase tracking-wide text-excel-green pb-2 border-b border-excel-border">
            <Link href="/cours-excel/bases" className="hover:underline">
              Parcours débutant
            </Link>
          </h2>
          <p className="mt-2.5 text-[13.5px] text-excel-text-secondary">
            Commencez dans l&apos;ordre par ces 8 premières leçons :
          </p>
          <ul className="mt-2.5 space-y-1.5 text-[14.5px] list-disc pl-5 text-excel-green">
            {[...beginnerBases, ...beginnerFormulas].map((lesson) => (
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
        </div>

        {/* Bloc 3 : Cours VBA */}
        <div className="bg-excel-bg-secondary border border-excel-border rounded-sm p-5 flex flex-col">
          <h2 className="text-[15px] font-bold uppercase tracking-wide text-excel-green pb-2 border-b border-excel-border">
            <Link href="/vba" className="hover:underline">
              Cours VBA
            </Link>
          </h2>
          <p className="mt-2.5 text-[13.5px] text-excel-text-secondary">
            Automatisez vos tâches Excel avec des macros et fonctions VBA :
          </p>
          <ol className="mt-3 space-y-2 text-[15px]">
            {vbaLessons.map((lesson, idx) => (
              <li key={lesson.slug} className="flex items-baseline gap-2">
                <span className="text-[13px] font-mono text-excel-text-secondary shrink-0">
                  {idx + 1}.
                </span>
                <Link
                  href={getLessonHref(lesson)}
                  className="text-excel-text hover:text-excel-green hover:underline leading-snug"
                >
                  {lesson.title}
                </Link>
              </li>
            ))}
          </ol>

          <div className="mt-5 pt-3 border-t border-excel-border">
            <p className="text-[13px] font-semibold uppercase tracking-wide text-excel-text-secondary mb-2">
              Aller plus loin sur Excel
            </p>
            <ul className="space-y-1.5 text-[14.5px] list-disc pl-5 text-excel-green">
              <li>
                <Link
                  href="/cours-excel/fonctions-recherche/recherchev"
                  className="text-excel-text hover:text-excel-green hover:underline"
                >
                  Relier deux tableaux avec RECHERCHEV
                </Link>
              </li>
              <li>
                <Link
                  href="/cours-excel/tableaux/creer-un-tableau"
                  className="text-excel-text hover:text-excel-green hover:underline"
                >
                  Créer un tableau structuré (Ctrl + L)
                </Link>
              </li>
              <li>
                <Link
                  href="/cours-excel/analyse-de-donnees/tableaux-croises-dynamiques"
                  className="text-excel-text hover:text-excel-green hover:underline"
                >
                  Créer un Tableau Croisé Dynamique
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Aperçus pédagogiques représentatifs issus des cours */}
      <section
        aria-labelledby="apercus-excel-heading"
        className="mt-10 pt-8 border-t border-excel-border"
      >
        <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 mb-4">
          <h2
            id="apercus-excel-heading"
            className="text-[17px] sm:text-[18px] font-bold uppercase tracking-wide text-excel-green"
          >
            Aperçus concrets issus des leçons
          </h2>
          <Link
            href="/cours-excel"
            className="text-[14px] text-excel-green hover:underline"
          >
            Explorer les 25 leçons illustrées →
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {homePreviews.map((item) => (
            <div
              key={item.href}
              className="flex flex-col justify-between bg-excel-bg-secondary border border-excel-border rounded-sm p-4"
            >
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-wide text-excel-green">
                  {item.label}
                </p>
                <h3 className="mt-1 mb-3 text-[15.5px] font-semibold text-excel-text leading-snug">
                  <Link href={item.href} className="hover:text-excel-green hover:underline">
                    {item.title}
                  </Link>
                </h3>
                <ExcelSheetBoard sheet={item.preview.sheet} compact />
              </div>
              <div className="mt-3 pt-2.5 border-t border-excel-border">
                <Link
                  href={item.href}
                  className="text-[13.5px] font-semibold text-excel-green hover:text-excel-green-dark hover:underline"
                >
                  Ouvrir cette leçon →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Grille rapide des Fonctions Excel (accès direct aux leçons) */}
      <section
        id="fonctions-excel"
        aria-labelledby="fonctions-heading"
        className="mt-10 pt-8 border-t border-excel-border scroll-mt-6"
      >
        <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 mb-4">
          <h2
            id="fonctions-heading"
            className="text-[17px] sm:text-[18px] font-bold uppercase tracking-wide text-excel-green"
          >
            Fonctions Excel abordées dans les cours
          </h2>
          <Link
            href="/cours-excel"
            className="text-[14px] text-excel-green hover:underline"
          >
            Voir tous les cours par rubrique →
          </Link>
        </div>

        <ul className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2.5">
          {excelFunctionShortcuts.map((fn) => (
            <li key={fn.name}>
              <Link
                href={fn.href}
                className="block text-center px-2.5 py-2 rounded-sm bg-excel-bg-secondary border border-excel-border text-[13.5px] font-mono font-medium text-excel-text hover:border-excel-green hover:bg-excel-green-soft hover:text-excel-green-dark transition-colors truncate"
                title={`Voir le cours sur la fonction ${fn.name}`}
              >
                {fn.name}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
