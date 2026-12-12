import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Category, Lesson, LessonLink } from "@/data/types";
import { getCategoryHref, getRelatedLessons } from "@/lib/curriculum";
import Breadcrumb, { type BreadcrumbItem } from "./Breadcrumb";
import LessonBlocks from "./LessonBlocks";
import CourseSidebar from "./CourseSidebar";
import RichText from "./RichText";

interface LessonViewProps {
  lesson: Lesson;
  category: Category;
  previous: LessonLink | null;
  next: LessonLink | null;
}

export default function LessonView({
  lesson,
  category,
  previous,
  next,
}: LessonViewProps) {
  const categoryHref = getCategoryHref(category);
  const sidebarMode = category.slug === "vba" ? "vba" : "excel";

  const breadcrumbItems: BreadcrumbItem[] = category.isStandaloneSection
    ? [
        { label: "Accueil", href: "/" },
        { label: category.title, href: categoryHref },
        { label: lesson.title },
      ]
    : [
        { label: "Accueil", href: "/" },
        { label: "Cours Excel", href: "/cours-excel" },
        { label: category.title, href: categoryHref },
        { label: lesson.title },
      ];

  const showToc = lesson.sections.length >= 4;
  const relatedLessons = getRelatedLessons(lesson);

  return (
    <div className="max-w-[1120px] mx-auto px-4 sm:px-6 py-8 sm:py-10">
      <div className="flex flex-col lg:flex-row lg:items-start gap-8 lg:gap-10">
        <article className="min-w-0 flex-1 max-w-[780px]">
          <Breadcrumb items={breadcrumbItems} />

          <header className="pb-6 border-b border-excel-border">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13.5px] text-excel-text-secondary mb-2">
              <Link
                href={categoryHref}
                className="text-excel-green hover:text-excel-green-dark hover:underline font-medium"
              >
                {category.title}
              </Link>
              <span aria-hidden="true">·</span>
              <span>Niveau {lesson.level}</span>
            </div>

            <h1 className="text-[28px] sm:text-[34px] font-bold tracking-tight text-excel-text leading-[1.2]">
              {lesson.title}
            </h1>

            <p className="mt-3.5 text-[16.5px] text-excel-text-secondary leading-[1.65]">
              <RichText text={lesson.intro} />
            </p>
          </header>

          {showToc && (
            <nav
              aria-label="Sommaire de la leçon"
              className="mt-6 p-4 rounded-sm bg-excel-bg-secondary border border-excel-border"
            >
              <p className="text-[13px] font-bold uppercase tracking-wide text-excel-green-dark mb-2">
                Plan de la leçon
              </p>
              <ol className="space-y-1 text-[14.5px] list-decimal pl-5 text-excel-text-secondary">
                {lesson.sections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="text-excel-green hover:text-excel-green-dark hover:underline"
                    >
                      {section.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          )}

          <div className="mt-8 space-y-10">
            {lesson.sections.map((section) => (
              <section key={section.id} aria-labelledby={section.id}>
                <h2
                  id={section.id}
                  className="text-[18px] sm:text-[19px] font-bold uppercase tracking-wide text-excel-green border-b border-excel-border pb-1.5 mb-4 scroll-mt-6"
                >
                  {section.title}
                </h2>
                <LessonBlocks blocks={section.blocks} />
              </section>
            ))}
          </div>

          <footer className="mt-12 pt-7 border-t border-excel-border space-y-6">
            {relatedLessons.length > 0 && (
              <section
                aria-labelledby="lecons-complementaires"
                className="p-4 rounded-sm bg-excel-bg-secondary border border-excel-border"
              >
                <h2
                  id="lecons-complementaires"
                  className="text-[13.5px] font-bold uppercase tracking-wide text-excel-green-dark mb-2.5"
                >
                  Tutoriels complémentaires
                </h2>
                <ul className="space-y-1.5 text-[14.5px] list-disc pl-5 text-excel-green">
                  {relatedLessons.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="text-excel-text hover:text-excel-green hover:underline"
                      >
                        {item.title}
                      </Link>
                      {item.categoryTitle && (
                        <span className="text-[13px] text-excel-text-secondary">
                          {" "}
                          ({item.categoryTitle})
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <nav
              aria-label="Navigation entre les leçons"
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              {previous ? (
                <Link
                  href={previous.href}
                  className="group block p-3.5 rounded-sm border border-excel-border hover:border-excel-green bg-excel-bg-secondary/50 transition-colors"
                >
                  <span className="inline-flex items-center gap-1.5 text-[13px] text-excel-text-secondary">
                    <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                    Leçon précédente
                  </span>
                  <span className="mt-1 block text-[15px] font-semibold text-excel-text group-hover:text-excel-green leading-snug">
                    {previous.title}
                  </span>
                </Link>
              ) : (
                <div className="hidden sm:block" />
              )}

              {next && (
                <Link
                  href={next.href}
                  className="group block p-3.5 rounded-sm border border-excel-border hover:border-excel-green bg-excel-bg-secondary/50 transition-colors sm:text-right"
                >
                  <span className="inline-flex items-center gap-1.5 text-[13px] text-excel-text-secondary sm:justify-end">
                    Leçon suivante
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                  <span className="mt-1 block text-[15px] font-semibold text-excel-text group-hover:text-excel-green leading-snug">
                    {next.title}
                  </span>
                </Link>
              )}
            </nav>

            <div>
              <Link
                href={categoryHref}
                className="inline-flex items-center gap-1.5 text-[14px] font-medium text-excel-green hover:text-excel-green-dark hover:underline"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                Retour à la rubrique : {category.title}
              </Link>
            </div>
          </footer>
        </article>

        <div className="w-full lg:w-[270px] shrink-0">
          <CourseSidebar
            mode={sidebarMode}
            activeCategory={category.slug}
            activeLessonSlug={lesson.slug}
          />
        </div>
      </div>
    </div>
  );
}
