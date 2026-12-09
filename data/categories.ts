import type { Category } from "./types";

export const categories: Category[] = [
  {
    slug: "bases",
    title: "Bases, tableaux et formats",
    shortTitle: "Bases & formats",
    level: "Débutant",
    order: 1,
    description:
      "Prendre en main l'interface Excel, manipuler cellules/lignes/colonnes, appliquer des bordures propres et formater nombres, euros et dates.",
    intro:
      "Ces quatre leçons posent toutes les bases indispensables pour travailler sereinement sur Microsoft Excel : repérer les zones de l'écran, sélectionner et figer des lignes, tracer des bordures propres et appliquer les bons formats de cellules.",
  },
  {
    slug: "formules",
    title: "Recopie et formules de calcul",
    shortTitle: "Formules",
    level: "Débutant",
    order: 2,
    description:
      "Utiliser la recopie incrémentée, écrire ses premières formules, maîtriser les références absolues ($) et les cinq fonctions essentielles.",
    intro:
      "Apprenez à exploiter la puissance de calcul d'Excel : gagner du temps avec la poignée de recopie, écrire des formules dynamiques, figer une cellule avec $ (F4) et utiliser SOMME, MOYENNE, MIN, MAX et NB.",
  },
  {
    slug: "fonctions-logiques",
    title: "Fonctions logiques et conditionnelles",
    shortTitle: "Fonctions SI & NB.SI",
    level: "Intermédiaire",
    order: 3,
    description:
      "Automatiser des tests avec SI, ET, OU, calculer des sommes et effectifs par critères (SOMME.SI, NB.SI, .ENS) et gérer les erreurs.",
    intro:
      "Les fonctions conditionnelles permettent d'adapter un résultat à vos règles métier, de totaliser des montants sur un ou plusieurs critères et de traiter proprement les messages d'erreur (#DIV/0!, #N/A, #VALEUR!).",
  },
  {
    slug: "fonctions-recherche",
    title: "Fonctions de recherche",
    shortTitle: "Recherche",
    level: "Intermédiaire",
    order: 4,
    description:
      "Croiser deux tableaux et retrouver automatiquement un prix ou une donnée avec RECHERCHEV, INDEX/EQUIV et RECHERCHEX.",
    intro:
      "Relier plusieurs tables est un besoin quotidien sur Excel. Découvrez pas à pas la méthode classique RECHERCHEV, la combinaison universelle INDEX + EQUIV, puis la fonction moderne RECHERCHEX.",
  },
  {
    slug: "texte-et-dates",
    title: "Fonctions de texte et de dates",
    shortTitle: "Texte & dates",
    level: "Intermédiaire",
    order: 5,
    description:
      "Nettoyer et découper des textes (SUPPRESPACE, GAUCHE, STXT, DROITE), calculer des jours ouvrés et cumuler plus de 24 heures.",
    intro:
      "Ces deux cours présentent les fonctions pratiques pour corriger des exports texte (espaces parasites, casse, codes composites) et maîtriser les calculs sur les dates et durées.",
  },
  {
    slug: "tableaux",
    title: "Tableaux structurés, tri et mise en forme conditionnelle",
    shortTitle: "Tableaux & filtres",
    level: "Intermédiaire",
    order: 6,
    description:
      "Créer un tableau structuré (Ctrl + L), trier et filtrer, créer des listes déroulantes (validation des données) et colorer selon une formule.",
    intro:
      "Structurez durablement vos bases de données avec les tableaux Excel officiels, sécurisez la saisie par listes déroulantes et mettez automatiquement en évidence les anomalies grâce à la mise en forme conditionnelle.",
  },
  {
    slug: "graphiques",
    title: "Graphiques",
    shortTitle: "Graphiques",
    level: "Intermédiaire",
    order: 7,
    description:
      "Choisir le type de graphique adapté (histogramme, courbe, barres, combiné) et construire des visuels propres et lisibles.",
    intro:
      "Sélectionnez la représentation adaptée à vos données (comparaison, évolution, classement) et appliquez les réglages essentiels pour obtenir un graphique immédiatement interprétable.",
  },
  {
    slug: "analyse-de-donnees",
    title: "Tableaux croisés dynamiques et analyse",
    shortTitle: "TCD & analyse",
    level: "Avancé",
    order: 8,
    description:
      "Synthétiser rapidement de grands tableaux avec les Tableaux Croisés Dynamiques (TCD) et les formules dynamiques FILTRE, TRIER, UNIQUE.",
    intro:
      "Passez à l'analyse de données à grande échelle : construisez des Tableaux Croisés Dynamiques propres en quelques clics et exploitez les fonctions de débordement dynamique d'Excel moderne.",
  },
  {
    slug: "vba",
    title: "VBA et Macros",
    shortTitle: "VBA",
    level: "Avancé",
    order: 9,
    isStandaloneSection: true,
    description:
      "Découvrir l'éditeur VBA (Alt + F11), écrire ses premières macros Sub, utiliser les variables, les conditions, les boucles et créer des fonctions personnalisées.",
    intro:
      "Le langage VBA (Visual Basic for Applications) permet d'automatiser des tâches répétitives dans Microsoft Excel sur ordinateur et d'écrire vos propres fonctions de calcul.",
  },
];
