import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Category, Lesson } from "@/data/types";
import { getLessonHref } from "@/lib/curriculum";
import { getLessonIllustrations } from "@/lib/illustrations";
import { categoryPreviewDemoMap } from "@/lib/category-previews";
import ExcelDemoRenderer from "@/components/excel/ExcelDemoRenderer";
import Breadcrumb, { type BreadcrumbItem } from "./Breadcrumb";
import CourseSidebar from "./CourseSidebar";

interface CategoryViewProps {
  category: Category;
  lessons: Lesson[];
}

export default function CategoryView({ category, lessons }: CategoryViewProps) {
  const sidebarMode = category.slug === "vba" ? "vba" : "excel";

  const breadcrumbItems: BreadcrumbItem[] = category.isStandaloneSection
    ? [
        { label: "Accueil", href: "/" },
        { label: category.title },
      ]
    : [
        { label: "Accueil", href: "/" },
        { label: "Cours Excel", href: "/cours-excel" },
        { label: category.title },
      ];

  return (
    <div className="max-w-[1120px] mx-auto px-4 sm:px-6 py-8 sm:py-10">
      <div className="flex flex-col lg:flex-row lg:items-start gap-8 lg:gap-10">
        <div className="min-w-0 flex-1 max-w-[780px]">
          <Breadcrumb items={breadcrumbItems} />

          <header className="pb-6 border-b border-excel-border">
            <p className="text-[13.5px] font-semibold uppercase tracking-wide text-excel-green mb-1.5">
              Niveau {category.level} · {lessons.length} cours
            </p>
            <h1 className="text-[28px] sm:text-[36px] font-bold tracking-tight text-excel-text leading-[1.2]">
              {category.title}
            </h1>
            <p className="mt-3.5 text-[16.5px] text-excel-text-secondary leading-[1.65]">
              {category.intro}
            </p>
          </header>

          <section
            aria-label={`Aperçu concret : ${category.title}`}
            className="mt-6"
          >
            <ExcelDemoRenderer
              id={categoryPreviewDemoMap[category.slug]}
              compact
            />
          </section>

          <section aria-labelledby="liste-des-cours" className="mt-6">
            <h2
              id="liste-des-cours"
              className="text-[15px] font-bold uppercase tracking-wide text-excel-green mb-3"
            >
              Leçons de cette rubrique
            </h2>

            <ol className="divide-y divide-excel-border border-t border-b border-excel-border">
              {lessons.map((lesson, index) => {
                const thumb = getLessonIllustrations(lesson)[0];
                return (
                  <li key={lesson.slug} className="py-5">
                    <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                      <div className="flex items-start gap-3.5 flex-1 min-w-0">
                        <span
                          aria-hidden="true"
                          className="text-[14px] font-mono font-bold text-excel-green pt-0.5 w-6 shrink-0"
                        >
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                            <h3 className="text-[18px] sm:text-[19px] font-semibold text-excel-text leading-snug">
                              <Link
                                href={getLessonHref(lesson)}
                                className="hover:text-excel-green hover:underline"
                              >
                                {lesson.title}
                              </Link>
                            </h3>
                            {lesson.level !== category.level && (
                              <span className="text-[13px] text-excel-text-secondary">
                                ({lesson.level})
                              </span>
                            )}
                          </div>
                          <p className="mt-1 text-[15px] text-excel-text-secondary leading-relaxed">
                            {lesson.description}
                          </p>
                          <div className="mt-2.5">
                            <Link
                              href={getLessonHref(lesson)}
                              className="inline-flex items-center gap-1 text-[14px] font-medium text-excel-green hover:text-excel-green-dark hover:underline"
                            >
                              Ouvrir la leçon
                              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                            </Link>
                          </div>
                        </div>
                      </div>

                      {thumb && (
                        <Link
                          href={getLessonHref(lesson)}
                          className="block sm:w-[190px] shrink-0 rounded-sm border border-[#D4DAD5] bg-white overflow-hidden hover:border-excel-green transition-colors"
                          aria-label={`Aperçu illustré : ${lesson.title}`}
                        >
                          <Image
                            src={thumb.src}
                            alt={thumb.alt}
                            width={thumb.width}
                            height={thumb.height}
                            sizes="(max-width: 640px) 100vw, 190px"
                            className="block w-full h-auto"
                          />
                        </Link>
                      )}
                    </div>
                  </li>
                );
              })}
            </ol>
          </section>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 text-[14px]">
            <Link
              href="/cours-excel"
              className="inline-flex items-center gap-1.5 font-medium text-excel-green hover:text-excel-green-dark hover:underline"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              Voir tout le catalogue Excel
            </Link>
            <Link
              href="/"
              className="text-excel-text-secondary hover:text-excel-text hover:underline"
            >
              Retour à l&apos;accueil
            </Link>
          </div>
        </div>

        <div className="w-full lg:w-[270px] shrink-0">
          <CourseSidebar mode={sidebarMode} activeCategory={category.slug} />
        </div>
      </div>
    </div>
  );
}
