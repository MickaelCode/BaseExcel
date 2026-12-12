import type { ExcelDemoId } from "./demo-types";

export type Level = "Débutant" | "Intermédiaire" | "Avancé";

export type CategorySlug =
  | "bases"
  | "formules"
  | "fonctions-logiques"
  | "fonctions-recherche"
  | "texte-et-dates"
  | "tableaux"
  | "graphiques"
  | "analyse-de-donnees"
  | "vba";

export interface Category {
  slug: CategorySlug;
  title: string;
  shortTitle: string;
  level: Level;
  description: string;
  intro: string;
  order: number;
  /** Route dédiée : "/vba" pour VBA, sinon "/cours-excel/[slug]" */
  isStandaloneSection?: boolean;
}

export type IllustrationId =
  | "excel-interface"
  | "ribbon-borders"
  | "ribbon-number-format"
  | "fill-handle"
  | "formula-bar-calc"
  | "auto-sum"
  | "fonction-si-example"
  | "recherchev-example"
  | "data-validation-dialog"
  | "conditional-formatting-rule"
  | "chart-quarterly"
  | "pivot-table-fields"
  | "vba-editor"
  | "vba-msgbox";

export interface SheetCellStyle {
  /** Coordonnée de la cellule, ex. "B2" ou "D2" */
  cell: string;
  /** Style visuel pédagogique */
  tone?: "active" | "formula" | "result" | "ref-blue" | "ref-red" | "header" | "muted" | "alert";
  bold?: boolean;
}

export type SheetBorderPreset = "grid" | "all-borders" | "outer-box" | "table-clean";

export type ContentBlock =
  | {
      type: "paragraph";
      text: string;
    }
  | {
      type: "subheading";
      text: string;
    }
  | {
      type: "list";
      ordered?: boolean;
      items: string[];
    }
  | {
      type: "steps";
      title?: string;
      items: string[];
    }
  | {
      type: "table";
      caption?: string;
      /** Affiche les repères de colonnes (A, B, C...) et de lignes (1, 2, 3...) façon feuille Excel */
      showGridHeaders?: boolean;
      /** Barre de formule affichée au-dessus de la feuille Excel (ex. cell: "D2", formula: "=B2*C2") */
      formulaBar?: {
        cell: string;
        content: string;
      };
      /** Cellule active encadrée en vert Excel avec poignée de recopie (ex. "D2") */
      activeCell?: string;
      /** Plage mise en surbrillance (ex. "A1:D4" ou "B2:B7") */
      selectedRange?: string;
      /** Style de bordure pédagogique pour illustrer les tableaux */
      borderPreset?: SheetBorderPreset;
      /** Mise en évidence spécifique de certaines cellules */
      highlights?: SheetCellStyle[];
      headers: string[];
      rows: string[][];
      alignments?: ("left" | "right" | "center")[];
    }
  | {
      type: "illustration";
      id: IllustrationId;
      alt: string;
      caption: string;
    }
  | {
      type: "demo";
      id: ExcelDemoId;
    }
  | {
      type: "formula";
      formula: string;
      syntax?: string;
      label?: string;
      result?: string;
      explanation?: string;
      commonMistake?: string;
    }
  | {
      type: "code";
      code: string;
      language?: "vba" | "excel";
      label?: string;
      result?: string;
    }
  | {
      type: "callout";
      variant: "note" | "tip" | "warning" | "version";
      title: string;
      text: string;
    };

export interface LessonSection {
  id: string;
  title: string;
  blocks: ContentBlock[];
}

export interface Lesson {
  slug: string;
  title: string;
  description: string;
  category: CategorySlug;
  level: Level;
  order: number;
  featured?: boolean;
  intro: string;
  sections: LessonSection[];
}

export interface LessonLink {
  title: string;
  href: string;
  categoryTitle: string;
}

export interface ExcelFunctionShortcut {
  name: string;
  href: string;
  category: CategorySlug;
}
