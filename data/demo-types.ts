export type ExcelDemoId =
  | "bases-plage-a1-c5"
  | "bases-avant-apres-format"
  | "bases-valeur-vs-affichage"
  | "formules-bon-commande-panier"
  | "formules-recopie-ventes"
  | "formules-references-tva-compare"
  | "formules-synthese-5-fonctions"
  | "logique-si-et-ou"
  | "logique-si-conditions"
  | "logique-somme-si-nb-si"
  | "logique-sierreur-avant-apres"
  | "recherche-recherchev-manquant"
  | "recherche-index-equiv-gauche"
  | "recherche-recherchex-complet"
  | "texte-nettoyage-avant-apres"
  | "texte-gauche-stxt-droite"
  | "dates-calculs-et-heures"
  | "tableaux-structure-tabventes"
  | "tableaux-tri-filtre-soustotal"
  | "tableaux-mfc-regles-visuelles"
  | "graphiques-histogramme-magasins"
  | "graphiques-courbe-evolution"
  | "graphiques-barres-classement"
  | "tcd-source-vers-synthese"
  | "dynamique-unique-trier-spill"
  | "dynamique-filtre-spill"
  | "vba-resultat-preparer-entete"
  | "vba-resultat-qualifier-commande"
  | "vba-boucle-remise-avant-apres"
  | "vba-fonction-prixttc";

export type DemoCellTone =
  | "active"
  | "formula"
  | "result"
  | "ref-blue"
  | "ref-red"
  | "header"
  | "muted"
  | "alert"
  | "duplicate"
  | "spill";

export interface DemoCellHighlight {
  /** Coordonnée Excel (ex. "D2", "B4") */
  cell: string;
  tone?: DemoCellTone;
  bold?: boolean;
  /** Barre de données conditionnelle (0 à 100) */
  dataBarPercent?: number;
}

export type DemoBorderPreset =
  | "grid"
  | "all-borders"
  | "outer-box"
  | "table-clean"
  | "structured-table";

export interface ExcelSheetData {
  /** Titre court affiché au-dessus de la feuille */
  title?: string;
  /** Nom de l'onglet Excel en bas de la feuille */
  sheetTab?: string;
  /** Barre de formule affichée en haut */
  formulaBar?: {
    cell: string;
    content: string;
  };
  /** Cellule sélectionnée (encadré vert Excel + poignée de recopie) */
  activeCell?: string;
  /** Plage sélectionnée (ex. "A1:C5") */
  selectedRange?: string;
  /** Plage de débordement matriciel (cadre bleu Excel moderne, ex. "E2:E4") */
  spillRange?: string;
  /** Affiche les flèches de filtre dans les en-têtes */
  filterHeaders?: boolean;
  /** Colonnes ayant un filtre actif (indices 0-based) */
  activeFilterColumns?: number[];
  /** Met en évidence la dernière ligne comme Ligne des totaux Excel */
  hasTotalRow?: boolean;
  borderPreset?: DemoBorderPreset;
  headers: string[];
  /** Lignes avec résultats affichés (valeurs précalculées vérifiées) */
  rows: string[][];
  /** Version optionnelle affichant les formules exactes dans les cellules */
  formulaRows?: string[][];
  alignments?: ("left" | "right" | "center")[];
  highlights?: DemoCellHighlight[];
  /** Numéro de la première ligne Excel (par défaut 1) */
  startRow?: number;
  /** Numéros de lignes Excel personnalisés (ex. après filtre : [2, 3, 4, 7]) */
  rowNumbers?: number[];
  /** Lettre de la première colonne Excel (par défaut "A") */
  startCol?: string;
  /** Numéros de lignes masquées par un filtre (note pédagogique) */
  hiddenRowsNote?: string;
}

export interface ExcelSheetDemoConfig {
  kind: "sheet";
  id: ExcelDemoId;
  sheet: ExcelSheetData;
  caption: string;
  explanation?: string;
}

export interface ExcelCompareDemoConfig {
  kind: "compare";
  id: ExcelDemoId;
  /** Étiquette du panneau gauche (ex. "Avant", "Table catalogue", "Tableau source") */
  leftLabel: string;
  leftSheet: ExcelSheetData;
  /** Étiquette du panneau droit (ex. "Après", "Table résultat", "Résultat filtré") */
  rightLabel: string;
  rightSheet: ExcelSheetData;
  /** Badge central décrivant la transformation (ex. "=RECHERCHEX(...)", "Ctrl + L") */
  connectorLabel?: string;
  caption: string;
  explanation?: string;
}

export interface ExcelChartPoint {
  label: string;
  value: number;
  displayValue: string;
  secondaryValue?: number;
  secondaryDisplay?: string;
}

export interface ExcelChartDemoConfig {
  kind: "chart";
  id: ExcelDemoId;
  variant: "column" | "line" | "bar";
  title: string;
  unitLabel: string;
  seriesName: string;
  points: ExcelChartPoint[];
  /** Mini-tableau source correspondant exactement au graphique */
  sourceSheet: ExcelSheetData;
  ariaLabel: string;
  caption: string;
  explanation?: string;
}

export type ExcelDemoConfig =
  | ExcelSheetDemoConfig
  | ExcelCompareDemoConfig
  | ExcelChartDemoConfig;
