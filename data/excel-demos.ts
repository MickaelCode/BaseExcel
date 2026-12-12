import type { ExcelDemoConfig, ExcelDemoId } from "./demo-types";

export const excelDemos: Record<ExcelDemoId, ExcelDemoConfig> = {
  // =========================================================================
  // A. BASES ET FORMATS
  // =========================================================================
  "bases-plage-a1-c5": {
    kind: "sheet",
    id: "bases-plage-a1-c5",
    sheet: {
      title: "Sélection de la plage A1:C5",
      sheetTab: "Ventes",
      formulaBar: { cell: "A1", content: "Article" },
      activeCell: "A1",
      selectedRange: "A1:C5",
      headers: ["Article", "Quantité", "Prix unitaire"],
      rows: [
        ["Cahier A4", "4", "3,50 €"],
        ["Ramette papier", "2", "6,00 €"],
        ["Classeur", "3", "4,20 €"],
        ["Stylos (lot)", "5", "2,80 €"],
      ],
      alignments: ["left", "right", "right"],
    },
    caption:
      "Plage rectangulaire A1:C5 sélectionnée : elle englobe les en-têtes (ligne 1) et les quatre lignes de produits (lignes 2 à 5).",
    explanation:
      "Le cadre vert délimite la plage active ; la cellule d'ancrage A1 reste blanche tandis que les autres cellules de la sélection apparaissent teintées.",
  },

  "bases-avant-apres-format": {
    kind: "compare",
    id: "bases-avant-apres-format",
    leftLabel: "Avant",
    connectorLabel: "Bordures + En-tête + Alignement + Format Monétaire",
    leftSheet: {
      title: "Saisie brute sans mise en forme",
      sheetTab: "Brut",
      headers: ["Article", "Quantité", "Prix unitaire", "Montant"],
      rows: [
        ["Clavier", "2", "35", "70"],
        ["Souris", "3", "20", "60"],
        ["Écran", "1", "180", "180"],
        ["Total HT", "6", "", "310"],
      ],
      alignments: ["left", "left", "left", "left"],
    },
    rightLabel: "Après",
    rightSheet: {
      title: "Tableau lisible prêt à imprimer",
      sheetTab: "Propre",
      borderPreset: "table-clean",
      hasTotalRow: true,
      headers: ["Article", "Quantité", "Prix unitaire", "Montant"],
      rows: [
        ["Clavier", "2", "35,00 €", "70,00 €"],
        ["Souris", "3", "20,00 €", "60,00 €"],
        ["Écran", "1", "180,00 €", "180,00 €"],
        ["Total HT", "6", "", "310,00 €"],
      ],
      alignments: ["left", "right", "right", "right"],
      highlights: [
        { cell: "A5", bold: true },
        { cell: "D5", tone: "result", bold: true },
      ],
    },
    caption:
      "Comparaison avant / après mise en forme sur les mêmes données (2 × 35 + 3 × 20 + 1 × 180 = 310,00 €).",
    explanation:
      "L'en-tête teinté, l'alignement à droite des nombres, le format Monétaire et la séparation de la ligne Total rendent la lecture immédiate.",
  },

  "bases-valeur-vs-affichage": {
    kind: "compare",
    id: "bases-valeur-vs-affichage",
    leftLabel: "Valeur stockée",
    connectorLabel: "Ctrl + 1 → Format de cellule (sans modifier le nombre)",
    leftSheet: {
      title: "Contenu réel lu dans la barre de formule",
      sheetTab: "Valeurs brutes",
      formulaBar: { cell: "B4", content: "46280" },
      activeCell: "B4",
      headers: ["Donnée", "Valeur réelle (Standard)"],
      rows: [
        ["Montant facture", "1450"],
        ["Taux de remise", "0,185"],
        ["Date d'échéance", "46280"],
        ["Volume annuel", "12500"],
      ],
      alignments: ["left", "right"],
      highlights: [
        { cell: "B2", tone: "muted" },
        { cell: "B3", tone: "muted" },
        { cell: "B4", tone: "ref-blue" },
        { cell: "B5", tone: "muted" },
      ],
    },
    rightLabel: "Format affiché",
    rightSheet: {
      title: "Même cellule après application d'un format",
      sheetTab: "Affichage",
      formulaBar: { cell: "B4", content: "15/09/2026" },
      activeCell: "B4",
      headers: ["Donnée", "Affichage formaté"],
      rows: [
        ["Montant facture", "1 450,00 €"],
        ["Taux de remise", "18,5 %"],
        ["Date d'échéance", "15/09/2026"],
        ["Volume annuel", "12 500"],
      ],
      alignments: ["left", "right"],
      highlights: [
        { cell: "B2", tone: "result" },
        { cell: "B3", tone: "result" },
        { cell: "B4", tone: "result" },
        { cell: "B5", tone: "result" },
      ],
    },
    caption:
      "Séparation entre la valeur numérique enregistrée par Excel et le format d'affichage choisi dans l'onglet Accueil.",
    explanation:
      "La date du 15/09/2026 correspond au nombre entier 46280 (nombre de jours depuis le 01/01/1900) ; 0,185 s'affiche 18,5 % mais reste calculable comme 0,185.",
  },

  // =========================================================================
  // B. FORMULES DE CALCUL
  // =========================================================================
  "formules-recopie-ventes": {
    kind: "sheet",
    id: "formules-recopie-ventes",
    sheet: {
      title: "Recopie d'une formule vers le bas (poignée de recopie)",
      sheetTab: "Recopie",
      formulaBar: { cell: "D2", content: "=B2*C2" },
      activeCell: "D2",
      selectedRange: "D2:D5",
      headers: ["Jour", "Heures", "Tarif horaire", "Montant"],
      rows: [
        ["Lundi", "4", "15 €", "60 €"],
        ["Mardi", "6", "15 €", "90 €"],
        ["Mercredi", "3", "15 €", "45 €"],
        ["Jeudi", "5", "15 €", "75 €"],
      ],
      formulaRows: [
        ["Lundi", "4", "15 €", "=B2*C2"],
        ["Mardi", "6", "15 €", "=B3*C3"],
        ["Mercredi", "3", "15 €", "=B4*C4"],
        ["Jeudi", "5", "15 €", "=B5*C5"],
      ],
      alignments: ["left", "right", "right", "right"],
      highlights: [
        { cell: "B2", tone: "ref-blue" },
        { cell: "C2", tone: "ref-red" },
      ],
    },
    caption:
      "Double-cliquer sur la poignée de recopie en D2 adapte automatiquement =B2*C2 en =B3*C3, =B4*C4 et =B5*C5.",
    explanation:
      "Basculez entre « Résultats » et « Formules » en haut à droite du tableau pour observer le décalage ligne par ligne.",
  },

  "formules-bon-commande-panier": {
    kind: "sheet",
    id: "formules-bon-commande-panier",
    sheet: {
      title: "Bon de commande : calcul dynamique par ligne et total",
      sheetTab: "Commande",
      formulaBar: { cell: "D2", content: "=B2*C2" },
      activeCell: "D2",
      hasTotalRow: true,
      headers: ["Produit", "Quantité", "Prix unitaire", "Total"],
      rows: [
        ["Clavier", "3", "25 €", "75 €"],
        ["Souris", "5", "12 €", "60 €"],
        ["Écran", "2", "180 €", "360 €"],
        ["Total général", "10", "", "495 €"],
      ],
      formulaRows: [
        ["Clavier", "3", "25 €", "=B2*C2"],
        ["Souris", "5", "12 €", "=B3*C3"],
        ["Écran", "2", "180 €", "=B4*C4"],
        ["Total général", "=SOMME(B2:B4)", "", "=SOMME(D2:D4)"],
      ],
      alignments: ["left", "right", "right", "right"],
      highlights: [
        { cell: "B2", tone: "ref-blue" },
        { cell: "C2", tone: "ref-red" },
        { cell: "D5", tone: "result", bold: true },
      ],
    },
    caption:
      "Formule =B2*C2 en D2 (3 × 25 € = 75 €), recopiée en D3 (60 €) et D4 (360 €), puis totalisée en D5 par =SOMME(D2:D4) = 495 €.",
    explanation:
      "Cliquez sur « Formules » pour inspecter exactement chaque calcul stocké dans la feuille (résultats précalculés vérifiés).",
  },

  "formules-references-tva-compare": {
    kind: "compare",
    id: "formules-references-tva-compare",
    leftLabel: "Sans $ (Erreur)",
    connectorLabel: "Touche F4 : E2 → $E$2",
    leftSheet: {
      title: "E2 se décale en E3 puis E4 (cellules vides)",
      sheetTab: "Erreur",
      formulaBar: { cell: "C3", content: "=B3*(1+E3)" },
      activeCell: "C3",
      headers: ["Produit", "Prix HT", "Prix TTC", "", "TVA"],
      rows: [
        ["Bureau", "250 €", "300 €", "", "20 %"],
        ["Chaise", "120 €", "120 €", "", ""],
        ["Lampe", "40 €", "40 €", "", ""],
      ],
      formulaRows: [
        ["Bureau", "250 €", "=B2*(1+E2)", "", "20 %"],
        ["Chaise", "120 €", "=B3*(1+E3)", "", ""],
        ["Lampe", "40 €", "=B4*(1+E4)", "", ""],
      ],
      alignments: ["left", "right", "right", "center", "right"],
      highlights: [
        { cell: "E2", tone: "ref-blue", bold: true },
        { cell: "C3", tone: "alert" },
        { cell: "C4", tone: "alert" },
      ],
    },
    rightLabel: "Avec $E$2 (Correct)",
    rightSheet: {
      title: "La cellule TVA ($E$2) reste figée sur toutes les lignes",
      sheetTab: "Correct",
      formulaBar: { cell: "C3", content: "=B3*(1+$E$2)" },
      activeCell: "C3",
      headers: ["Produit", "Prix HT", "Prix TTC", "", "TVA"],
      rows: [
        ["Bureau", "250 €", "300 €", "", "20 %"],
        ["Chaise", "120 €", "144 €", "", ""],
        ["Lampe", "40 €", "48 €", "", ""],
      ],
      formulaRows: [
        ["Bureau", "250 €", "=B2*(1+$E$2)", "", "20 %"],
        ["Chaise", "120 €", "=B3*(1+$E$2)", "", ""],
        ["Lampe", "40 €", "=B4*(1+$E$2)", "", ""],
      ],
      alignments: ["left", "right", "right", "center", "right"],
      highlights: [
        { cell: "E2", tone: "ref-blue", bold: true },
        { cell: "C2", tone: "result" },
        { cell: "C3", tone: "result" },
        { cell: "C4", tone: "result" },
      ],
    },
    caption:
      "Effet immédiat de la référence absolue : sans $, la TVA disparaît dès la 2e ligne (120 € au lieu de 144 €).",
    explanation:
      "En figeant la cellule du taux avec $, seule la référence du Prix HT (B2, B3, B4) progresse lors de la recopie.",
  },

  "formules-synthese-5-fonctions": {
    kind: "sheet",
    id: "formules-synthese-5-fonctions",
    sheet: {
      title: "Synthèse complète d'un semestre sur B2:B7",
      sheetTab: "Ventes S1",
      formulaBar: { cell: "B8", content: "=SOMME(B2:B7)" },
      activeCell: "B8",
      selectedRange: "B2:B7",
      headers: ["Indicateur / Mois", "Chiffre d'affaires"],
      rows: [
        ["Janvier", "4 200 €"],
        ["Février", "3 800 €"],
        ["Mars", "5 100 €"],
        ["Avril", "4 600 €"],
        ["Mai", "5 500 €"],
        ["Juin", "4 800 €"],
        ["Total (SOMME)", "28 000 €"],
        ["Moyenne (MOYENNE)", "4 666,67 €"],
        ["Maximum (MAX)", "5 500 €"],
        ["Minimum (MIN)", "3 800 €"],
        ["Mois renseignés (NB)", "6"],
      ],
      formulaRows: [
        ["Janvier", "4 200 €"],
        ["Février", "3 800 €"],
        ["Mars", "5 100 €"],
        ["Avril", "4 600 €"],
        ["Mai", "5 500 €"],
        ["Juin", "4 800 €"],
        ["Total (SOMME)", "=SOMME(B2:B7)"],
        ["Moyenne (MOYENNE)", "=MOYENNE(B2:B7)"],
        ["Maximum (MAX)", "=MAX(B2:B7)"],
        ["Minimum (MIN)", "=MIN(B2:B7)"],
        ["Mois renseignés (NB)", "=NB(B2:B7)"],
      ],
      alignments: ["left", "right"],
      highlights: [
        { cell: "A8", bold: true },
        { cell: "B8", tone: "result", bold: true },
        { cell: "B9", tone: "result" },
        { cell: "B10", tone: "result" },
        { cell: "B11", tone: "result" },
        { cell: "B12", tone: "result" },
      ],
    },
    caption:
      "Les cinq fonctions essentielles appliquées à la même plage B2:B7 : SOMME (28 000 €), MOYENNE (4 666,67 €), MAX (5 500 €), MIN (3 800 €) et NB (6).",
    explanation:
      "Affichez le mode « Formules » pour vérifier que toutes les syntaxes s'appuient sur la même plage B2:B7.",
  },

  // =========================================================================
  // C. FONCTIONS LOGIQUES ET CONDITIONNELLES
  // =========================================================================
  "logique-si-et-ou": {
    kind: "sheet",
    id: "logique-si-et-ou",
    sheet: {
      title: "Frais de port offerts avec SI + ET",
      sheetTab: "Livraisons",
      formulaBar: { cell: "D2", content: '=SI(ET(B2>=100; C2="France"); 0; 9,9)' },
      activeCell: "D2",
      headers: ["Commande", "Montant", "Pays", "Frais de port"],
      rows: [
        ["C01", "140 €", "France", "0,00 €"],
        ["C02", "85 €", "France", "9,90 €"],
        ["C03", "160 €", "Belgique", "9,90 €"],
        ["C04", "100 €", "France", "0,00 €"],
      ],
      formulaRows: [
        ["C01", "140 €", "France", '=SI(ET(B2>=100; C2="France"); 0; 9,9)'],
        ["C02", "85 €", "France", '=SI(ET(B3>=100; C3="France"); 0; 9,9)'],
        ["C03", "160 €", "Belgique", '=SI(ET(B4>=100; C4="France"); 0; 9,9)'],
        ["C04", "100 €", "France", '=SI(ET(B5>=100; C5="France"); 0; 9,9)'],
      ],
      alignments: ["left", "right", "left", "right"],
      highlights: [
        { cell: "B2", tone: "ref-blue" },
        { cell: "C2", tone: "ref-red" },
        { cell: "D2", tone: "result" },
        { cell: "D3", tone: "alert" },
        { cell: "D4", tone: "alert" },
        { cell: "D5", tone: "result" },
      ],
    },
    caption:
      "Port gratuit (0,00 €) uniquement lorsque les deux conditions sont réunies : Montant >= 100 € ET Pays = France.",
    explanation:
      "C02 échoue sur le montant (85 < 100), C03 échoue sur le pays (Belgique), tandis que C04 atteint exactement le seuil 100 €.",
  },

  "logique-si-conditions": {
    kind: "sheet",
    id: "logique-si-conditions",
    sheet: {
      title: "Attribution d'une mention sur 3 paliers avec SI.CONDITIONS",
      sheetTab: "Mentions",
      formulaBar: {
        cell: "C2",
        content:
          '=SI.CONDITIONS(B2>=16; "Très bien"; B2>=10; "Satisfaisant"; VRAI; "Insuffisant")',
      },
      activeCell: "C2",
      headers: ["Candidat", "Note / 20", "Mention"],
      rows: [
        ["Alice", "17,5", "Très bien"],
        ["Karim", "8,5", "Insuffisant"],
        ["Claire", "13,0", "Satisfaisant"],
        ["Lucas", "16,0", "Très bien"],
      ],
      formulaRows: [
        [
          "Alice",
          "17,5",
          '=SI.CONDITIONS(B2>=16; "Très bien"; B2>=10; "Satisfaisant"; VRAI; "Insuffisant")',
        ],
        [
          "Karim",
          "8,5",
          '=SI.CONDITIONS(B3>=16; "Très bien"; B3>=10; "Satisfaisant"; VRAI; "Insuffisant")',
        ],
        [
          "Claire",
          "13,0",
          '=SI.CONDITIONS(B4>=16; "Très bien"; B4>=10; "Satisfaisant"; VRAI; "Insuffisant")',
        ],
        [
          "Lucas",
          "16,0",
          '=SI.CONDITIONS(B5>=16; "Très bien"; B5>=10; "Satisfaisant"; VRAI; "Insuffisant")',
        ],
      ],
      alignments: ["left", "right", "left"],
      highlights: [
        { cell: "C2", tone: "result" },
        { cell: "C3", tone: "alert" },
        { cell: "C4", tone: "ref-blue" },
        { cell: "C5", tone: "result" },
      ],
    },
    caption:
      "Chaque note est testée du palier le plus élevé (>= 16) au plus bas ; VRAI capture tous les cas inférieurs à 10.",
  },

  "logique-somme-si-nb-si": {
    kind: "compare",
    id: "logique-somme-si-nb-si",
    leftLabel: "Base commandes",
    connectorLabel: "NB.SI / SOMME.SI / NB.SI.ENS / SOMME.SI.ENS",
    leftSheet: {
      title: "Données sources (A1:D6)",
      sheetTab: "Commandes",
      headers: ["Cmd", "Région", "Statut", "Montant"],
      rows: [
        ["C01", "Nord", "Payée", "320 €"],
        ["C02", "Sud", "Payée", "180 €"],
        ["C03", "Nord", "En attente", "240 €"],
        ["C04", "Nord", "Payée", "410 €"],
        ["C05", "Ouest", "Payée", "150 €"],
      ],
      alignments: ["left", "left", "left", "right"],
      highlights: [
        { cell: "B2", tone: "result" },
        { cell: "C2", tone: "result" },
        { cell: "D2", tone: "result" },
        { cell: "B4", tone: "ref-blue" },
        { cell: "B5", tone: "result" },
        { cell: "C5", tone: "result" },
        { cell: "D5", tone: "result" },
      ],
    },
    rightLabel: "Tableau de synthèse",
    rightSheet: {
      title: "Résultats calculés par critères",
      sheetTab: "Synthèse",
      startCol: "F",
      formulaBar: {
        cell: "G5",
        content: '=SOMME.SI.ENS(D2:D6; B2:B6; "Nord"; C2:C6; "Payée")',
      },
      activeCell: "G5",
      headers: ["Indicateur", "Résultat"],
      rows: [
        ["Nb Nord", "3"],
        ["Total Nord", "970 €"],
        ["Nb Nord Payée", "2"],
        ["Total Nord Payée", "730 €"],
      ],
      formulaRows: [
        ["Nb Nord", '=NB.SI(B2:B6; "Nord")'],
        ["Total Nord", '=SOMME.SI(B2:B6; "Nord"; D2:D6)'],
        ["Nb Nord Payée", '=NB.SI.ENS(B2:B6; "Nord"; C2:C6; "Payée")'],
        [
          "Total Nord Payée",
          '=SOMME.SI.ENS(D2:D6; B2:B6; "Nord"; C2:C6; "Payée")',
        ],
      ],
      alignments: ["left", "right"],
      highlights: [
        { cell: "G2", tone: "ref-blue" },
        { cell: "G3", tone: "ref-blue" },
        { cell: "G4", tone: "result" },
        { cell: "G5", tone: "result", bold: true },
      ],
    },
    caption:
      "Vérification exacte : Nord compte 3 lignes (320 + 240 + 410 = 970 €), dont 2 payées (320 + 410 = 730 €).",
    explanation:
      "Cliquez sur « Formules » dans le panneau de droite pour comparer l'ordre des arguments entre SOMME.SI et SOMME.SI.ENS.",
  },

  "logique-sierreur-avant-apres": {
    kind: "compare",
    id: "logique-sierreur-avant-apres",
    leftLabel: "Sans SIERREUR",
    connectorLabel: "=SIERREUR(C2/B2; 0)",
    leftSheet: {
      title: "Division par 0 en ligne 3 → #DIV/0!",
      sheetTab: "Avant",
      formulaBar: { cell: "D3", content: "=C3/B3" },
      activeCell: "D3",
      headers: ["Produit", "Qté", "Total", "Prix moyen"],
      rows: [
        ["Clavier", "4", "100 €", "25,00 €"],
        ["Souris", "0", "0 €", "#DIV/0!"],
        ["Écran", "2", "360 €", "180,00 €"],
      ],
      alignments: ["left", "right", "right", "right"],
      highlights: [
        { cell: "B3", tone: "alert" },
        { cell: "D3", tone: "alert", bold: true },
      ],
    },
    rightLabel: "Avec SIERREUR",
    rightSheet: {
      title: "Affichage propre sans casser les totaux",
      sheetTab: "Après",
      formulaBar: { cell: "D3", content: "=SIERREUR(C3/B3; 0)" },
      activeCell: "D3",
      headers: ["Produit", "Qté", "Total", "Prix moyen"],
      rows: [
        ["Clavier", "4", "100 €", "25,00 €"],
        ["Souris", "0", "0 €", "0,00 €"],
        ["Écran", "2", "360 €", "180,00 €"],
      ],
      formulaRows: [
        ["Clavier", "4", "100 €", "=SIERREUR(C2/B2; 0)"],
        ["Souris", "0", "0 €", "=SIERREUR(C3/B3; 0)"],
        ["Écran", "2", "360 €", "=SIERREUR(C4/B4; 0)"],
      ],
      alignments: ["left", "right", "right", "right"],
      highlights: [{ cell: "D3", tone: "result", bold: true }],
    },
    caption:
      "Avant / après SIERREUR : lorsque la quantité vaut 0 en B3, l'erreur #DIV/0! est remplacée proprement par 0,00 €.",
  },

  // =========================================================================
  // D. FONCTIONS DE RECHERCHE
  // =========================================================================
  "recherche-recherchev-manquant": {
    kind: "compare",
    id: "recherche-recherchev-manquant",
    leftLabel: "Table de référence",
    connectorLabel: "=RECHERCHEV(E2; $A$2:$C$5; 3; FAUX)",
    leftSheet: {
      title: "Catalogue (A1:C5)",
      sheetTab: "Catalogue",
      headers: ["Référence", "Désignation", "Prix HT"],
      rows: [
        ["REF-10", "Clavier mécanique", "79 €"],
        ["REF-20", "Souris sans fil", "34 €"],
        ["REF-30", "Support écran", "45 €"],
        ["REF-40", "Webcam HD", "62 €"],
      ],
      alignments: ["left", "left", "right"],
      highlights: [
        { cell: "A2", tone: "ref-blue" },
        { cell: "C2", tone: "result" },
        { cell: "A4", tone: "ref-blue", bold: true },
        { cell: "C4", tone: "result", bold: true },
      ],
    },
    rightLabel: "Table de résultat",
    rightSheet: {
      title: "Prix récupérés + cas d'une référence absente",
      sheetTab: "Commandes",
      startCol: "E",
      formulaBar: { cell: "F4", content: "=RECHERCHEV(E4; $A$2:$C$5; 3; FAUX)" },
      activeCell: "F4",
      headers: ["Code cherché", "Prix trouvé"],
      rows: [
        ["REF-30", "45 €"],
        ["REF-10", "79 €"],
        ["REF-99", "#N/A"],
      ],
      formulaRows: [
        ["REF-30", "=RECHERCHEV(E2; $A$2:$C$5; 3; FAUX)"],
        ["REF-10", "=RECHERCHEV(E3; $A$2:$C$5; 3; FAUX)"],
        ["REF-99", "=RECHERCHEV(E4; $A$2:$C$5; 3; FAUX)"],
      ],
      alignments: ["left", "right"],
      highlights: [
        { cell: "E2", tone: "ref-blue" },
        { cell: "F2", tone: "result" },
        { cell: "E3", tone: "ref-blue" },
        { cell: "F3", tone: "result" },
        { cell: "E4", tone: "alert" },
        { cell: "F4", tone: "alert", bold: true },
      ],
    },
    caption:
      "Correspondance exacte avec RECHERCHEV : REF-30 renvoie 45 €, REF-10 renvoie 79 €, et un code absent (REF-99) affiche #N/A.",
    explanation:
      "Pour remplacer #N/A par un texte propre avec RECHERCHEV, entourez la formule de =SIERREUR(RECHERCHEV(...); \"Introuvable\").",
  },

  "recherche-index-equiv-gauche": {
    kind: "compare",
    id: "recherche-index-equiv-gauche",
    leftLabel: "Table catalogue",
    connectorLabel: "=INDEX($A$2:$A$5; EQUIV(E3; $B$2:$B$5; 0))",
    leftSheet: {
      title: "Colonnes A (Réf.) ← B (Désignation) → C (Prix)",
      sheetTab: "Catalogue",
      headers: ["Référence", "Désignation", "Prix HT"],
      rows: [
        ["REF-10", "Clavier mécanique", "79 €"],
        ["REF-20", "Souris sans fil", "34 €"],
        ["REF-30", "Support écran", "45 €"],
        ["REF-40", "Webcam HD", "62 €"],
      ],
      alignments: ["left", "left", "right"],
      highlights: [
        { cell: "A4", tone: "result", bold: true },
        { cell: "B4", tone: "ref-blue", bold: true },
        { cell: "C4", tone: "result" },
      ],
    },
    rightLabel: "Recherche droite & gauche",
    rightSheet: {
      title: "INDEX + EQUIV fonctionne dans les deux sens",
      sheetTab: "Recherches",
      startCol: "E",
      formulaBar: {
        cell: "F3",
        content: "=INDEX($A$2:$A$5; EQUIV(E3; $B$2:$B$5; 0))",
      },
      activeCell: "F3",
      headers: ["Valeur cherchée", "Résultat trouvé"],
      rows: [
        ["REF-30", "45 €"],
        ["Support écran", "REF-30"],
      ],
      formulaRows: [
        ["REF-30", "=INDEX($C$2:$C$5; EQUIV(E2; $A$2:$A$5; 0))"],
        ["Support écran", "=INDEX($A$2:$A$5; EQUIV(E3; $B$2:$B$5; 0))"],
      ],
      alignments: ["left", "right"],
      highlights: [
        { cell: "E2", tone: "ref-blue" },
        { cell: "F2", tone: "result" },
        { cell: "E3", tone: "ref-blue" },
        { cell: "F3", tone: "result", bold: true },
      ],
    },
    caption:
      "Ligne 2 : recherche vers la droite (Prix HT = 45 €). Ligne 3 : recherche vers la gauche depuis la colonne B pour retrouver REF-30 en colonne A.",
    explanation:
      "EQUIV trouve la position 3 sur la ligne « Support écran », puis INDEX extrait la 3e cellule de la colonne A ($A$2:$A$5).",
  },

  "recherche-recherchex-complet": {
    kind: "compare",
    id: "recherche-recherchex-complet",
    leftLabel: "Table catalogue",
    connectorLabel: '=RECHERCHEX(E2; $A$2:$A$5; $C$2:$C$5; "Référence inconnue")',
    leftSheet: {
      title: "Plage recherche A2:A5 → Plage renvoyée C2:C5",
      sheetTab: "Catalogue",
      headers: ["Référence", "Désignation", "Prix HT"],
      rows: [
        ["REF-10", "Clavier mécanique", "79 €"],
        ["REF-20", "Souris sans fil", "34 €"],
        ["REF-30", "Support écran", "45 €"],
        ["REF-40", "Webcam HD", "62 €"],
      ],
      alignments: ["left", "left", "right"],
      highlights: [
        { cell: "A3", tone: "ref-blue" },
        { cell: "C3", tone: "result" },
        { cell: "A4", tone: "ref-blue", bold: true },
        { cell: "C4", tone: "result", bold: true },
      ],
    },
    rightLabel: "Résultat RECHERCHEX",
    rightSheet: {
      title: "Correspondance exacte + gestion native d'absence",
      sheetTab: "Devis",
      startCol: "E",
      formulaBar: {
        cell: "F4",
        content:
          '=RECHERCHEX(E4; $A$2:$A$5; $C$2:$C$5; "Référence inconnue")',
      },
      activeCell: "F4",
      headers: ["Code cherché", "Prix trouvé"],
      rows: [
        ["REF-30", "45 €"],
        ["REF-20", "34 €"],
        ["REF-99", "Référence inconnue"],
      ],
      formulaRows: [
        [
          "REF-30",
          '=RECHERCHEX(E2; $A$2:$A$5; $C$2:$C$5; "Référence inconnue")',
        ],
        [
          "REF-20",
          '=RECHERCHEX(E3; $A$2:$A$5; $C$2:$C$5; "Référence inconnue")',
        ],
        [
          "REF-99",
          '=RECHERCHEX(E4; $A$2:$A$5; $C$2:$C$5; "Référence inconnue")',
        ],
      ],
      alignments: ["left", "right"],
      highlights: [
        { cell: "E2", tone: "ref-blue" },
        { cell: "F2", tone: "result" },
        { cell: "E3", tone: "ref-blue" },
        { cell: "F3", tone: "result" },
        { cell: "E4", tone: "alert" },
        { cell: "F4", tone: "duplicate", bold: true },
      ],
    },
    caption:
      "Avec RECHERCHEX, le 4e argument gère directement la référence absente REF-99 sans afficher #N/A ni imbriquer SIERREUR.",
  },

  // =========================================================================
  // E. TEXTE ET DATES
  // =========================================================================
  "texte-nettoyage-avant-apres": {
    kind: "compare",
    id: "texte-nettoyage-avant-apres",
    leftLabel: "Export brut",
    connectorLabel: '=NOMPROPRE(SUPPRESPACE(B2)) & " " & MAJUSCULE(SUPPRESPACE(A2))',
    leftSheet: {
      title: "Espaces parasites et casse incohérente",
      sheetTab: "Import",
      headers: ["Nom brut", "Prénom brut"],
      rows: [
        ["   dupont  ", "claire"],
        ["MARTIN", " jean-luc "],
        ["  lefevre ", "  SOPHIE"],
      ],
      alignments: ["left", "left"],
      highlights: [
        { cell: "A2", tone: "alert" },
        { cell: "B3", tone: "alert" },
        { cell: "A4", tone: "alert" },
        { cell: "B4", tone: "alert" },
      ],
    },
    rightLabel: "Texte nettoyé",
    rightSheet: {
      title: "Identité harmonisée en colonne C",
      sheetTab: "Propre",
      startCol: "C",
      formulaBar: {
        cell: "C2",
        content: '=NOMPROPRE(SUPPRESPACE(B2)) & " " & MAJUSCULE(SUPPRESPACE(A2))',
      },
      activeCell: "C2",
      headers: ["Client formaté"],
      rows: [["Claire DUPONT"], ["Jean-Luc MARTIN"], ["Sophie LEFEVRE"]],
      formulaRows: [
        ['=NOMPROPRE(SUPPRESPACE(B2)) & " " & MAJUSCULE(SUPPRESPACE(A2))'],
        ['=NOMPROPRE(SUPPRESPACE(B3)) & " " & MAJUSCULE(SUPPRESPACE(A3))'],
        ['=NOMPROPRE(SUPPRESPACE(B4)) & " " & MAJUSCULE(SUPPRESPACE(A4))'],
      ],
      alignments: ["left"],
      highlights: [
        { cell: "C2", tone: "result" },
        { cell: "C3", tone: "result" },
        { cell: "C4", tone: "result" },
      ],
    },
    caption:
      "SUPPRESPACE élimine les espaces invisibles en début/fin de cellule avant d'appliquer NOMPROPRE et MAJUSCULE.",
  },

  "texte-gauche-stxt-droite": {
    kind: "sheet",
    id: "texte-gauche-stxt-droite",
    sheet: {
      title: "Découpage d'un code structuré avec GAUCHE, STXT et DROITE",
      sheetTab: "Codes",
      formulaBar: { cell: "C2", content: "=STXT(A2; 4; 4)" },
      activeCell: "C2",
      headers: ["Code dossier", "Pays (GAUCHE)", "Année (STXT)", "N° (DROITE)"],
      rows: [
        ["FR-2026-048", "FR", "2026", "048"],
        ["BE-2026-112", "BE", "2026", "112"],
      ],
      formulaRows: [
        ["FR-2026-048", "=GAUCHE(A2; 2)", "=STXT(A2; 4; 4)", "=DROITE(A2; 3)"],
        ["BE-2026-112", "=GAUCHE(A3; 2)", "=STXT(A3; 4; 4)", "=DROITE(A3; 3)"],
      ],
      alignments: ["left", "center", "center", "center"],
      highlights: [
        { cell: "A2", tone: "ref-blue" },
        { cell: "B2", tone: "result" },
        { cell: "C2", tone: "result" },
        { cell: "D2", tone: "result" },
      ],
    },
    caption:
      "Extraction des 3 segments du code FR-2026-048 : 2 caractères à gauche (FR), 4 dès la 4e position (2026) et 3 à droite (048).",
  },

  "dates-calculs-et-heures": {
    kind: "compare",
    id: "dates-calculs-et-heures",
    leftLabel: "Dates & jours ouvrés",
    connectorLabel: "NB.JOURS.OUVRES + Format [h]:mm",
    leftSheet: {
      title: "Calculs sur un planning (mars 2026)",
      sheetTab: "Planning",
      formulaBar: { cell: "D2", content: "=NB.JOURS.OUVRES(B2; C2)" },
      activeCell: "D2",
      headers: ["Tâche", "Début", "Fin", "Ouvrés"],
      rows: [
        ["Audit", "02/03/2026", "13/03/2026", "10"],
        ["Dev", "16/03/2026", "27/03/2026", "10"],
        ["Aujourd'hui", "=AUJOURDHUI()", "Dynamique", "—"],
      ],
      formulaRows: [
        ["Audit", "02/03/2026", "13/03/2026", "=NB.JOURS.OUVRES(B2; C2)"],
        ["Dev", "16/03/2026", "27/03/2026", "=NB.JOURS.OUVRES(B3; C3)"],
        ["Aujourd'hui", "=AUJOURDHUI()", "Date du PC", "—"],
      ],
      alignments: ["left", "right", "right", "right"],
      highlights: [
        { cell: "D2", tone: "result" },
        { cell: "D3", tone: "result" },
      ],
    },
    rightLabel: "Cumul > 24 h",
    rightSheet: {
      title: "5 × 07:30 : format hh:mm (B7) vs [h]:mm (B8)",
      sheetTab: "Heures",
      formulaBar: { cell: "B8", content: "=SOMME(B2:B6)" },
      activeCell: "B8",
      hasTotalRow: true,
      headers: ["Jour", "Durée"],
      rows: [
        ["Lundi", "07:30"],
        ["Mardi", "07:30"],
        ["Mercredi", "07:30"],
        ["Jeudi", "07:30"],
        ["Vendredi", "07:30"],
        ["Total (format hh:mm)", "13:30"],
        ["Total (format [h]:mm)", "37:30"],
      ],
      formulaRows: [
        ["Lundi", "07:30"],
        ["Mardi", "07:30"],
        ["Mercredi", "07:30"],
        ["Jeudi", "07:30"],
        ["Vendredi", "07:30"],
        ["Total (format hh:mm)", "=SOMME(B2:B6)"],
        ["Total (format [h]:mm)", "=SOMME(B2:B6)"],
      ],
      alignments: ["left", "right"],
      highlights: [
        { cell: "B7", tone: "alert", bold: true },
        { cell: "B8", tone: "result", bold: true },
      ],
    },
    caption:
      "À gauche : 10 jours ouvrés entre le lundi 02/03 et le vendredi 13/03/2026. À droite : [h]:mm affiche 37:30 au lieu de 13:30.",
  },

  // =========================================================================
  // F. TABLEAUX STRUCTURÉS, TRI, FILTRES & MFC
  // =========================================================================
  "tableaux-structure-tabventes": {
    kind: "sheet",
    id: "tableaux-structure-tabventes",
    sheet: {
      title: "Tableau structuré nommé « TabVentes » (Ctrl + L)",
      sheetTab: "Ventes",
      borderPreset: "structured-table",
      filterHeaders: true,
      hasTotalRow: true,
      formulaBar: { cell: "D2", content: "=[@Quantité]*[@[Prix unitaire]]" },
      activeCell: "D2",
      headers: ["Produit", "Quantité", "Prix unitaire", "Total HT"],
      rows: [
        ["Clavier", "3", "25,00 €", "75,00 €"],
        ["Souris", "5", "12,00 €", "60,00 €"],
        ["Écran", "2", "180,00 €", "360,00 €"],
        ["Total", "10", "", "495,00 €"],
      ],
      formulaRows: [
        ["Clavier", "3", "25,00 €", "=[@Quantité]*[@[Prix unitaire]]"],
        ["Souris", "5", "12,00 €", "=[@Quantité]*[@[Prix unitaire]]"],
        ["Écran", "2", "180,00 €", "=[@Quantité]*[@[Prix unitaire]]"],
        ["Total", "=SOUS.TOTAL(109;[Quantité])", "", "=SOUS.TOTAL(109;[Total HT])"],
      ],
      alignments: ["left", "right", "right", "right"],
      highlights: [{ cell: "D5", tone: "result", bold: true }],
    },
    caption:
      "Véritable tableau Excel (Ctrl + L) : boutons de filtre intégrés, lignes alternées, formules structurées lisibles et ligne des totaux basée sur SOUS.TOTAL.",
    explanation:
      "Affichez « Formules » pour voir la notation structurée [@Quantité]*[@[Prix unitaire]] qui s'étend automatiquement à toute nouvelle ligne.",
  },

  "tableaux-tri-filtre-soustotal": {
    kind: "sheet",
    id: "tableaux-tri-filtre-soustotal",
    sheet: {
      title: "Filtre actif sur Région = « Nord » + Tri Montant décroissant",
      sheetTab: "Commandes",
      borderPreset: "structured-table",
      filterHeaders: true,
      activeFilterColumns: [1],
      hasTotalRow: true,
      rowNumbers: [2, 3, 4, 7],
      formulaBar: { cell: "D7", content: "=SOUS.TOTAL(9; D2:D6)" },
      activeCell: "D7",
      headers: ["Commande", "Région", "Statut", "Montant"],
      rows: [
        ["C04", "Nord", "Payée", "410 €"],
        ["C01", "Nord", "Payée", "320 €"],
        ["C03", "Nord", "En attente", "240 €"],
        ["Total visible (SOUS.TOTAL)", "3 lignes", "", "970 €"],
      ],
      formulaRows: [
        ["C04", "Nord", "Payée", "410 €"],
        ["C01", "Nord", "Payée", "320 €"],
        ["C03", "Nord", "En attente", "240 €"],
        ["Total visible (SOUS.TOTAL)", "3 / 5", "", "=SOUS.TOTAL(9; D2:D6)"],
      ],
      alignments: ["left", "left", "left", "right"],
      highlights: [{ cell: "D7", tone: "result", bold: true }],
      hiddenRowsNote:
        "Lignes 5 et 6 masquées par le filtre (C02 Sud 180 €, C05 Ouest 150 €) — SOMME renverrait 1 300 € au lieu de 970 €.",
    },
    caption:
      "Tri décroissant sur Montant après filtrage sur Région = Nord : SOUS.TOTAL(9; D2:D6) n'additionne que les 3 lignes affichées (410 + 320 + 240 = 970 €).",
  },

  "tableaux-mfc-regles-visuelles": {
    kind: "sheet",
    id: "tableaux-mfc-regles-visuelles",
    sheet: {
      title: "Trois règles prédéfinies combinées : doublons, seuil < 10 et barres de données",
      sheetTab: "Stocks",
      headers: ["Code", "Article", "Stock", "Ventes / mois"],
      rows: [
        ["REF-10", "Clavier", "24", "85"],
        ["REF-20", "Souris", "18", "52"],
        ["REF-20", "Souris (doublon)", "4", "68"],
        ["REF-40", "Adaptateur USB-C", "7", "34"],
      ],
      alignments: ["left", "left", "right", "right"],
      highlights: [
        { cell: "A3", tone: "duplicate" },
        { cell: "A4", tone: "duplicate" },
        { cell: "C4", tone: "alert" },
        { cell: "C5", tone: "alert" },
        { cell: "D2", dataBarPercent: 94, bold: true },
        { cell: "D3", dataBarPercent: 58 },
        { cell: "D4", dataBarPercent: 76 },
        { cell: "D5", dataBarPercent: 38 },
      ],
    },
    caption:
      "En jaune : valeurs en double (REF-20). En rouge : stocks inférieurs au seuil de 10 (4 et 7). En colonne D : barres de données proportionnelles.",
  },

  // =========================================================================
  // G. GRAPHIQUES (basés sur données exactes)
  // =========================================================================
  "graphiques-histogramme-magasins": {
    kind: "chart",
    id: "graphiques-histogramme-magasins",
    variant: "column",
    title: "Chiffre d'affaires par magasin (en €)",
    unitLabel: "€",
    seriesName: "Chiffre d'affaires",
    points: [
      { label: "Lyon", value: 42500, displayValue: "42 500 €" },
      { label: "Nantes", value: 38200, displayValue: "38 200 €" },
      { label: "Lille", value: 34800, displayValue: "34 800 €" },
      { label: "Bordeaux", value: 29400, displayValue: "29 400 €" },
    ],
    sourceSheet: {
      title: "Données A1:B5",
      sheetTab: "Magasins",
      selectedRange: "A1:B5",
      headers: ["Magasin", "CA (€)"],
      rows: [
        ["Lyon", "42 500 €"],
        ["Nantes", "38 200 €"],
        ["Lille", "34 800 €"],
        ["Bordeaux", "29 400 €"],
      ],
      alignments: ["left", "right"],
    },
    ariaLabel:
      "Histogramme vertical comparant le chiffre d'affaires de 4 magasins : Lyon 42 500 euros, Nantes 38 200 euros, Lille 34 800 euros et Bordeaux 29 400 euros",
    caption:
      "Histogramme vertical : idéal pour comparer quelques catégories indépendantes avec un axe vertical démarrant à 0 €.",
  },

  "graphiques-courbe-evolution": {
    kind: "chart",
    id: "graphiques-courbe-evolution",
    variant: "line",
    title: "Évolution mensuelle des ventes — S1 (en €)",
    unitLabel: "€",
    seriesName: "Ventes mensuelles",
    points: [
      { label: "Jan", value: 4200, displayValue: "4 200 €" },
      { label: "Fév", value: 3800, displayValue: "3 800 €" },
      { label: "Mar", value: 5100, displayValue: "5 100 €" },
      { label: "Avr", value: 4600, displayValue: "4 600 €" },
      { label: "Mai", value: 5500, displayValue: "5 500 €" },
      { label: "Juin", value: 4800, displayValue: "4 800 €" },
    ],
    sourceSheet: {
      title: "Données A1:B7",
      sheetTab: "S1",
      selectedRange: "A1:B7",
      headers: ["Mois", "CA (€)"],
      rows: [
        ["Janvier", "4 200 €"],
        ["Février", "3 800 €"],
        ["Mars", "5 100 €"],
        ["Avril", "4 600 €"],
        ["Mai", "5 500 €"],
        ["Juin", "4 800 €"],
      ],
      alignments: ["left", "right"],
    },
    ariaLabel:
      "Graphique en courbe montrant l'évolution mensuelle du chiffre d'affaires de janvier à juin : 4 200, 3 800, 5 100, 4 600, 5 500 et 4 800 euros",
    caption:
      "Graphique en courbe : met immédiatement en évidence les pics (mai à 5 500 €) et les creux (février à 3 800 €) dans le temps.",
  },

  "graphiques-barres-classement": {
    kind: "chart",
    id: "graphiques-barres-classement",
    variant: "bar",
    title: "Top 5 des produits par chiffre d'affaires (en €)",
    unitLabel: "€",
    seriesName: "CA produit",
    points: [
      { label: "Écran 27 pouces", value: 18600, displayValue: "18 600 €" },
      { label: "Chaise ergonomique", value: 14200, displayValue: "14 200 €" },
      { label: "Clavier mécanique", value: 9800, displayValue: "9 800 €" },
      { label: "Webcam HD", value: 6400, displayValue: "6 400 €" },
      { label: "Souris sans fil", value: 4900, displayValue: "4 900 €" },
    ],
    sourceSheet: {
      title: "Données triées A1:B6",
      sheetTab: "Top 5",
      selectedRange: "A1:B6",
      headers: ["Produit", "CA (€)"],
      rows: [
        ["Écran 27 pouces", "18 600 €"],
        ["Chaise ergonomique", "14 200 €"],
        ["Clavier mécanique", "9 800 €"],
        ["Webcam HD", "6 400 €"],
        ["Souris sans fil", "4 900 €"],
      ],
      alignments: ["left", "right"],
    },
    ariaLabel:
      "Graphique en barres horizontales classant 5 produits du plus grand au plus petit chiffre d'affaires : Écran 27 pouces 18 600 euros jusqu'à Souris sans fil 4 900 euros",
    caption:
      "Barres horizontales triées : recommandées dès que les libellés sont longs ou qu'on souhaite afficher un classement clair.",
  },

  // =========================================================================
  // H. TABLEAUX CROISÉS DYNAMIQUES & TABLEAUX DYNAMIQUES (SPILL)
  // =========================================================================
  "tcd-source-vers-synthese": {
    kind: "compare",
    id: "tcd-source-vers-synthese",
    leftLabel: "Table source (5 lignes)",
    connectorLabel: "Lignes : Région · Colonnes : Catégorie · Valeurs : Somme de Montant HT",
    leftSheet: {
      title: "Ventes brutes (A1:D6)",
      sheetTab: "Ventes",
      headers: ["Date", "Région", "Catégorie", "Montant HT"],
      rows: [
        ["05/01/2026", "Nord", "Mobilier", "850 €"],
        ["12/01/2026", "Sud", "Informatique", "1 200 €"],
        ["18/02/2026", "Nord", "Informatique", "640 €"],
        ["24/02/2026", "Nord", "Mobilier", "450 €"],
        ["03/03/2026", "Sud", "Mobilier", "920 €"],
      ],
      alignments: ["right", "left", "left", "right"],
      highlights: [
        { cell: "D2", tone: "ref-blue" },
        { cell: "D5", tone: "ref-blue" },
      ],
    },
    rightLabel: "TCD généré",
    rightSheet: {
      title: "Synthèse croisée automatique",
      sheetTab: "TCD",
      borderPreset: "table-clean",
      filterHeaders: true,
      hasTotalRow: true,
      headers: ["Région", "Informatique", "Mobilier", "Total général"],
      rows: [
        ["Nord", "640 €", "1 300 €", "1 940 €"],
        ["Sud", "1 200 €", "920 €", "2 120 €"],
        ["Total général", "1 840 €", "2 220 €", "4 060 €"],
      ],
      alignments: ["left", "right", "right", "right"],
      highlights: [
        { cell: "C2", tone: "ref-blue", bold: true },
        { cell: "D4", tone: "result", bold: true },
      ],
    },
    caption:
      "Correspondance exacte entre la source et le TCD : Nord + Mobilier additionne 850 € + 450 € = 1 300 € ; Total général = 4 060 €.",
  },

  "dynamique-unique-trier-spill": {
    kind: "compare",
    id: "dynamique-unique-trier-spill",
    leftLabel: "Plage source",
    connectorLabel: "=TRIER(UNIQUE(B2:B6)) → Débordement bleu sur E2:E4",
    leftSheet: {
      title: "Colonne Région avec doublons (B2:B6)",
      sheetTab: "Commandes",
      selectedRange: "B2:B6",
      headers: ["Cmd", "Région", "Montant"],
      rows: [
        ["C01", "Nord", "320 €"],
        ["C02", "Sud", "180 €"],
        ["C03", "Nord", "240 €"],
        ["C04", "Nord", "410 €"],
        ["C05", "Ouest", "150 €"],
      ],
      alignments: ["left", "left", "right"],
    },
    rightLabel: "Zone déversée (Spill)",
    rightSheet: {
      title: "Une seule formule en E2 remplit E2:E4",
      sheetTab: "Synthèse",
      startCol: "E",
      formulaBar: { cell: "E2", content: "=TRIER(UNIQUE(B2:B6))" },
      activeCell: "E2",
      spillRange: "E2:E4",
      headers: ["Régions uniques"],
      rows: [["Nord"], ["Ouest"], ["Sud"]],
      formulaRows: [["=TRIER(UNIQUE(B2:B6))"], ["(débordement)"], ["(débordement)"]],
      alignments: ["left"],
    },
    caption:
      "La formule est saisie uniquement dans E2 : le cadre bleu signale la zone de débordement générée automatiquement par Excel (Nord, Ouest, Sud).",
  },

  "dynamique-filtre-spill": {
    kind: "compare",
    id: "dynamique-filtre-spill",
    leftLabel: "Base source (A1:D6)",
    connectorLabel: '=FILTRE(A2:D6; B2:B6="Nord"; "Aucune commande")',
    leftSheet: {
      title: "Toutes les commandes",
      sheetTab: "Base",
      headers: ["Cmd", "Région", "Statut", "Montant"],
      rows: [
        ["C01", "Nord", "Payée", "320 €"],
        ["C02", "Sud", "Payée", "180 €"],
        ["C03", "Nord", "En attente", "240 €"],
        ["C04", "Nord", "Payée", "410 €"],
        ["C05", "Ouest", "Payée", "150 €"],
      ],
      alignments: ["left", "left", "left", "right"],
      highlights: [
        { cell: "B2", tone: "ref-blue" },
        { cell: "B4", tone: "ref-blue" },
        { cell: "B5", tone: "ref-blue" },
      ],
    },
    rightLabel: "Extraction dynamique",
    rightSheet: {
      title: "Résultat déversé sur F2:I4 (formule unique en F2)",
      sheetTab: "Extrait Nord",
      startCol: "F",
      formulaBar: {
        cell: "F2",
        content: '=FILTRE(A2:D6; B2:B6="Nord"; "Aucune commande")',
      },
      activeCell: "F2",
      spillRange: "F2:I4",
      headers: ["Cmd", "Région", "Statut", "Montant"],
      rows: [
        ["C01", "Nord", "Payée", "320 €"],
        ["C03", "Nord", "En attente", "240 €"],
        ["C04", "Nord", "Payée", "410 €"],
      ],
      alignments: ["left", "left", "left", "right"],
    },
    caption:
      "FILTRE recopie dynamiquement les 3 lignes de la région Nord dans F2:I4. Si une nouvelle commande Nord est ajoutée à la source, l'extraction grandit automatiquement.",
  },

  // =========================================================================
  // I. VBA ET MACROS (résultats réels dans la feuille Excel)
  // =========================================================================
  "vba-resultat-preparer-entete": {
    kind: "sheet",
    id: "vba-resultat-preparer-entete",
    sheet: {
      title: "Résultat dans Feuil1 après exécution de Sub PreparerEnTete() (F5)",
      sheetTab: "Feuil1",
      activeCell: "A1",
      headers: ["Produit", "Quantité", "Montant HT"],
      rows: [
        ["", "", ""],
        ["", "", ""],
      ],
      alignments: ["left", "left", "left"],
      highlights: [
        { cell: "A1", tone: "header", bold: true },
        { cell: "B1", tone: "header", bold: true },
        { cell: "C1", tone: "header", bold: true },
      ],
    },
    caption:
      "Effet immédiat de la macro dans Feuil1 : les cellules A1:C1 contiennent les trois titres en gras sur fond vert pâle RGB(235, 244, 238).",
  },

  "vba-resultat-qualifier-commande": {
    kind: "sheet",
    id: "vba-resultat-qualifier-commande",
    sheet: {
      title: "Résultat écrit par If...Then...ElseIf...Else dans la feuille Commandes",
      sheetTab: "Commandes",
      activeCell: "C2",
      headers: ["Commande", "Montant (col. B)", "Statut écrit par VBA (col. C)"],
      rows: [
        ["CMD-101", "1 250 €", "Prioritaire"],
        ["CMD-102", "480 €", "Standard"],
        ["CMD-103", "180 €", "Petite commande"],
      ],
      alignments: ["left", "right", "left"],
      highlights: [
        { cell: "C2", tone: "result", bold: true },
        { cell: "C3", tone: "ref-blue" },
        { cell: "C4", tone: "muted" },
      ],
    },
    caption:
      "Selon le montant lu en colonne B (>= 1 000 €, >= 300 € ou < 300 €), la macro écrit exactement le statut correspondant en colonne C.",
  },

  "vba-boucle-remise-avant-apres": {
    kind: "compare",
    id: "vba-boucle-remise-avant-apres",
    leftLabel: "Avant macro",
    connectorLabel: "Exécution de Sub AppliquerRemiseTableau() (F5)",
    leftSheet: {
      title: "Feuille Ventes avant la boucle For i = 2 To derniereLigne",
      sheetTab: "Ventes",
      headers: ["Client", "Montant HT", "Montant net"],
      rows: [
        ["Atelier Nord", "600,00 €", ""],
        ["Studio Sud", "320,00 €", ""],
        ["Bureau Ouest", "850,00 €", ""],
        ["Agence Est", "490,00 €", ""],
      ],
      alignments: ["left", "right", "right"],
    },
    rightLabel: "Après macro",
    rightSheet: {
      title: "Remise de 10 % appliquée dès 500 € en colonne C",
      sheetTab: "Ventes",
      activeCell: "C2",
      headers: ["Client", "Montant HT", "Montant net"],
      rows: [
        ["Atelier Nord", "600,00 €", "540,00 €"],
        ["Studio Sud", "320,00 €", "320,00 €"],
        ["Bureau Ouest", "850,00 €", "765,00 €"],
        ["Agence Est", "490,00 €", "490,00 €"],
      ],
      alignments: ["left", "right", "right"],
      highlights: [
        { cell: "C2", tone: "result", bold: true },
        { cell: "C3", tone: "muted" },
        { cell: "C4", tone: "result", bold: true },
        { cell: "C5", tone: "muted" },
      ],
    },
    caption:
      "Vérification ligne par ligne : 600 × 0,9 = 540,00 € et 850 × 0,9 = 765,00 € ; les montants sous 500 € (320 € et 490 €) restent inchangés.",
  },

  "vba-fonction-prixttc": {
    kind: "sheet",
    id: "vba-fonction-prixttc",
    sheet: {
      title: "Appel de la fonction VBA personnalisée PrixTTC directement dans Excel",
      sheetTab: "Tarifs",
      formulaBar: { cell: "C2", content: "=PrixTTC(B2; 0,055)" },
      activeCell: "C2",
      headers: ["Produit", "Montant HT", "Prix TTC (VBA)"],
      rows: [
        ["Livre technique (TVA 5,5 %)", "100,00 €", "105,50 €"],
        ["Clavier (TVA 20 % par défaut)", "100,00 €", "120,00 €"],
        ["Bureau (TVA 20 % par défaut)", "250,00 €", "300,00 €"],
      ],
      formulaRows: [
        ["Livre technique (TVA 5,5 %)", "100,00 €", "=PrixTTC(B2; 0,055)"],
        ["Clavier (TVA 20 % par défaut)", "100,00 €", "=PrixTTC(B3)"],
        ["Bureau (TVA 20 % par défaut)", "250,00 €", "=PrixTTC(B4)"],
      ],
      alignments: ["left", "right", "right"],
      highlights: [
        { cell: "C2", tone: "result", bold: true },
        { cell: "C3", tone: "result" },
        { cell: "C4", tone: "result" },
      ],
    },
    caption:
      "Une Function VBA placée dans un module standard s'utilise comme n'importe quelle formule Excel (100 × 1,055 = 105,50 € ; 250 × 1,2 = 300,00 €).",
  },
};

export function getExcelDemo(id: ExcelDemoId): ExcelDemoConfig {
  return excelDemos[id];
}
