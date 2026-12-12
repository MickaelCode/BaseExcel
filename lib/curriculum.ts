import { categories } from "@/data/categories";
import { beginnerLessons } from "@/data/lessons/beginner";
import { intermediateLessons } from "@/data/lessons/intermediate";
import { advancedLessons } from "@/data/lessons/advanced";
import type {
  Category,
  CategorySlug,
  ExcelFunctionShortcut,
  Lesson,
  LessonLink,
  Level,
} from "@/data/types";

export const allCategories: Category[] = [...categories].sort(
  (a, b) => a.order - b.order
);

export const allLessons: Lesson[] = [
  ...beginnerLessons,
  ...intermediateLessons,
  ...advancedLessons,
].sort((a, b) => a.order - b.order);

export const excelCategories: Category[] = allCategories.filter(
  (category) => !category.isStandaloneSection
);

export const vbaCategory: Category = allCategories.find(
  (category) => category.slug === "vba"
)!;

export const excelFunctionShortcuts: ExcelFunctionShortcut[] = [
  { name: "SOMME", href: "/cours-excel/formules/fonctions-courantes#exemple-ventes", category: "formules" },
  { name: "MOYENNE", href: "/cours-excel/formules/fonctions-courantes#exemple-ventes", category: "formules" },
  { name: "MIN", href: "/cours-excel/formules/fonctions-courantes#exemple-ventes", category: "formules" },
  { name: "MAX", href: "/cours-excel/formules/fonctions-courantes#exemple-ventes", category: "formules" },
  { name: "NB", href: "/cours-excel/formules/fonctions-courantes#nb-vs-nbval", category: "formules" },
  { name: "NBVAL", href: "/cours-excel/formules/fonctions-courantes#nb-vs-nbval", category: "formules" },
  { name: "SI", href: "/cours-excel/fonctions-logiques/fonction-si#syntaxe-si", category: "fonctions-logiques" },
  { name: "ET / OU", href: "/cours-excel/fonctions-logiques/fonction-si#combiner-et-ou", category: "fonctions-logiques" },
  { name: "SI.CONDITIONS", href: "/cours-excel/fonctions-logiques/fonction-si#plusieurs-paliers", category: "fonctions-logiques" },
  { name: "NB.SI", href: "/cours-excel/fonctions-logiques/somme-si-nb-si#critere-unique", category: "fonctions-logiques" },
  { name: "NB.SI.ENS", href: "/cours-excel/fonctions-logiques/somme-si-nb-si#criteres-multiples", category: "fonctions-logiques" },
  { name: "SOMME.SI", href: "/cours-excel/fonctions-logiques/somme-si-nb-si#critere-unique", category: "fonctions-logiques" },
  { name: "SOMME.SI.ENS", href: "/cours-excel/fonctions-logiques/somme-si-nb-si#criteres-multiples", category: "fonctions-logiques" },
  { name: "SIERREUR", href: "/cours-excel/fonctions-logiques/gerer-erreurs-sierreur#utiliser-sierreur", category: "fonctions-logiques" },
  { name: "RECHERCHEV", href: "/cours-excel/fonctions-recherche/recherchev#syntaxe-recherchev", category: "fonctions-recherche" },
  { name: "INDEX", href: "/cours-excel/fonctions-recherche/index-equiv#role-deux-fonctions", category: "fonctions-recherche" },
  { name: "EQUIV", href: "/cours-excel/fonctions-recherche/index-equiv#role-deux-fonctions", category: "fonctions-recherche" },
  { name: "RECHERCHEX", href: "/cours-excel/fonctions-recherche/recherchex#syntaxe-recherchex", category: "fonctions-recherche" },
  { name: "SUPPRESPACE", href: "/cours-excel/texte-et-dates/fonctions-texte#nettoyer-casse-espaces", category: "texte-et-dates" },
  { name: "GAUCHE", href: "/cours-excel/texte-et-dates/fonctions-texte#extraire-caracteres", category: "texte-et-dates" },
  { name: "STXT", href: "/cours-excel/texte-et-dates/fonctions-texte#extraire-caracteres", category: "texte-et-dates" },
  { name: "DROITE", href: "/cours-excel/texte-et-dates/fonctions-texte#extraire-caracteres", category: "texte-et-dates" },
  { name: "AUJOURDHUI", href: "/cours-excel/texte-et-dates/dates-et-heures#calculs-dates", category: "texte-et-dates" },
  { name: "NB.JOURS.OUVRES", href: "/cours-excel/texte-et-dates/dates-et-heures#calculs-dates", category: "texte-et-dates" },
  { name: "SOUS.TOTAL", href: "/cours-excel/tableaux/tri-filtres-validation#filtres-efficaces", category: "tableaux" },
  { name: "UNIQUE", href: "/cours-excel/analyse-de-donnees/tableaux-dynamiques-filtre-unique#unique-et-trier", category: "analyse-de-donnees" },
  { name: "TRIER", href: "/cours-excel/analyse-de-donnees/tableaux-dynamiques-filtre-unique#unique-et-trier", category: "analyse-de-donnees" },
  { name: "FILTRE", href: "/cours-excel/analyse-de-donnees/tableaux-dynamiques-filtre-unique#fonction-filtre", category: "analyse-de-donnees" },
];

export function getCategoryHref(categoryOrSlug: Category | CategorySlug): string {
  const slug =
    typeof categoryOrSlug === "string" ? categoryOrSlug : categoryOrSlug.slug;
  if (slug === "vba") {
    return "/vba";
  }
  return `/cours-excel/${slug}`;
}

export function getLessonHref(lesson: Pick<Lesson, "category" | "slug">): string {
  if (lesson.category === "vba") {
    return `/vba/${lesson.slug}`;
  }
  return `/cours-excel/${lesson.category}/${lesson.slug}`;
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return allCategories.find((category) => category.slug === slug);
}

export function getLessonsByCategory(categorySlug: CategorySlug): Lesson[] {
  return allLessons.filter((lesson) => lesson.category === categorySlug);
}

export function getLesson(categorySlug: string, lessonSlug: string): Lesson | undefined {
  return allLessons.find(
    (lesson) => lesson.category === categorySlug && lesson.slug === lessonSlug
  );
}

export function getFeaturedLessons(): Lesson[] {
  return allLessons.filter((lesson) => lesson.featured);
}

export function getAdjacentLessons(lesson: Lesson): {
  previous: LessonLink | null;
  next: LessonLink | null;
} {
  const index = allLessons.findIndex(
    (item) => item.category === lesson.category && item.slug === lesson.slug
  );

  if (index === -1) {
    return { previous: null, next: null };
  }

  const prevLesson = index > 0 ? allLessons[index - 1] : null;
  const nextLesson = index < allLessons.length - 1 ? allLessons[index + 1] : null;

  return {
    previous: prevLesson
      ? {
          title: prevLesson.title,
          href: getLessonHref(prevLesson),
          categoryTitle: getCategoryBySlug(prevLesson.category)?.shortTitle ?? "",
        }
      : null,
    next: nextLesson
      ? {
          title: nextLesson.title,
          href: getLessonHref(nextLesson),
          categoryTitle: getCategoryBySlug(nextLesson.category)?.shortTitle ?? "",
        }
      : null,
  };
}

export function getCategoriesByLevel(level: Level): Category[] {
  return allCategories.filter((category) => category.level === level);
}

const complementaryLessonSlugs: Partial<Record<string, string[]>> = {
  "decouvrir-excel": [
    "cellules-lignes-colonnes",
    "saisie-mise-en-forme",
    "premieres-formules",
  ],
  "cellules-lignes-colonnes": [
    "bordures-et-mise-en-forme",
    "creer-un-tableau",
    "recopie-incrementee",
  ],
  "bordures-et-mise-en-forme": [
    "saisie-mise-en-forme",
    "creer-un-tableau",
    "mise-en-forme-conditionnelle",
  ],
  "saisie-mise-en-forme": [
    "dates-et-heures",
    "premieres-formules",
    "bordures-et-mise-en-forme",
  ],
  "recopie-incrementee": [
    "premieres-formules",
    "references-de-cellules",
    "fonctions-courantes",
  ],
  "premieres-formules": [
    "references-de-cellules",
    "fonctions-courantes",
    "gerer-erreurs-sierreur",
  ],
  "references-de-cellules": [
    "premieres-formules",
    "recherchev",
    "mise-en-forme-conditionnelle",
  ],
  "fonctions-courantes": [
    "somme-si-nb-si",
    "creer-un-tableau",
    "choisir-et-creer-graphique",
  ],
  "fonction-si": [
    "somme-si-nb-si",
    "gerer-erreurs-sierreur",
    "mise-en-forme-conditionnelle",
  ],
  "somme-si-nb-si": [
    "fonction-si",
    "tableaux-croises-dynamiques",
    "tableaux-dynamiques-filtre-unique",
  ],
  "gerer-erreurs-sierreur": [
    "recherchev",
    "recherchex",
    "fonction-si",
  ],
  recherchev: [
    "index-equiv",
    "recherchex",
    "gerer-erreurs-sierreur",
  ],
  "index-equiv": [
    "recherchev",
    "recherchex",
    "references-de-cellules",
  ],
  recherchex: [
    "index-equiv",
    "recherchev",
    "tableaux-dynamiques-filtre-unique",
  ],
  "fonctions-texte": [
    "dates-et-heures",
    "tri-filtres-validation",
    "boucles-et-procedures",
  ],
  "dates-et-heures": [
    "saisie-mise-en-forme",
    "fonctions-texte",
    "tableaux-croises-dynamiques",
  ],
  "creer-un-tableau": [
    "tri-filtres-validation",
    "mise-en-forme-conditionnelle",
    "tableaux-croises-dynamiques",
  ],
  "tri-filtres-validation": [
    "creer-un-tableau",
    "tableaux-dynamiques-filtre-unique",
    "mise-en-forme-conditionnelle",
  ],
  "mise-en-forme-conditionnelle": [
    "references-de-cellules",
    "fonction-si",
    "creer-un-tableau",
  ],
  "choisir-et-creer-graphique": [
    "tableaux-croises-dynamiques",
    "fonctions-courantes",
    "creer-un-tableau",
  ],
  "tableaux-croises-dynamiques": [
    "creer-un-tableau",
    "somme-si-nb-si",
    "tableaux-dynamiques-filtre-unique",
  ],
  "tableaux-dynamiques-filtre-unique": [
    "recherchex",
    "tableaux-croises-dynamiques",
    "tri-filtres-validation",
  ],
  "decouvrir-vba": [
    "variables-et-conditions",
    "boucles-et-procedures",
    "creer-un-tableau",
  ],
  "variables-et-conditions": [
    "decouvrir-vba",
    "boucles-et-procedures",
    "fonction-si",
  ],
  "boucles-et-procedures": [
    "variables-et-conditions",
    "decouvrir-vba",
    "fonctions-texte",
  ],
};

export function getRelatedLessons(lesson: Lesson): LessonLink[] {
  const targetSlugs = complementaryLessonSlugs[lesson.slug] ?? [];
  const related: LessonLink[] = [];

  for (const slug of targetSlugs) {
    const found = allLessons.find((item) => item.slug === slug);
    if (found && found.slug !== lesson.slug) {
      related.push({
        title: found.title,
        href: getLessonHref(found),
        categoryTitle: getCategoryBySlug(found.category)?.shortTitle ?? "",
      });
    }
  }

  return related;
}
