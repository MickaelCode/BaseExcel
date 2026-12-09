import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Page introuvable (404)",
  description:
    "Le cours Excel ou la rubrique demandée est introuvable. Parcourez le catalogue complet des cours gratuits sur ExcelBase.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <div className="max-w-[640px] mx-auto px-4 sm:px-6 py-20">
      <p className="text-[13px] font-semibold uppercase tracking-wide text-excel-green mb-2">
        Erreur 404
      </p>
      <h1 className="text-[32px] sm:text-[38px] font-bold tracking-tight text-excel-text leading-tight">
        Page introuvable
      </h1>
      <p className="mt-4 text-[16px] sm:text-[17px] text-excel-text-secondary leading-relaxed">
        Le cours ou la catégorie que vous recherchez n&apos;existe pas ou a été
        déplacé.
      </p>

      <div className="mt-8 flex flex-wrap items-center gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-excel-green hover:bg-excel-green-dark text-white text-[15px] font-semibold transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Retour à l&apos;accueil
        </Link>
        <Link
          href="/cours-excel"
          className="inline-flex items-center px-4 py-2.5 rounded border border-excel-border hover:border-excel-green text-excel-text hover:text-excel-green-dark text-[15px] font-medium transition-colors"
        >
          Parcourir les cours Excel
        </Link>
      </div>
    </div>
  );
}
