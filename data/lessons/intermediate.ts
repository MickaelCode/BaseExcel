import type { Lesson } from "../types";

export const intermediateLessons: Lesson[] = [
  // =========================================================================
  // CATÉGORIE : FONCTIONS LOGIQUES ET CONDITIONNELLES
  // =========================================================================
  {
    slug: "fonction-si",
    title: "Prendre des décisions avec la fonction SI",
    description:
      "Afficher un résultat différent selon une condition grâce à SI, combiner plusieurs tests avec ET et OU, et utiliser SI.CONDITIONS.",
    category: "fonctions-logiques",
    level: "Intermédiaire",
    order: 9,
    featured: true,
    intro:
      "La fonction `SI` évalue une condition (un test logique) et renvoie une valeur si le test est vrai, ou une autre valeur s'il est faux.",
    sections: [
      {
        id: "syntaxe-si",
        title: "Syntaxe et opérateurs de comparaison",
        blocks: [
          {
            type: "formula",
            label: "Syntaxe de la fonction SI",
            formula: '=SI(B2>=10; "Admis"; "Refusé")',
            syntax: "=SI(test_logique; valeur_si_vrai; valeur_si_faux)",
            explanation:
              "Un texte renvoyé par une formule doit toujours être entouré de guillemets droits (`\"Admis\"`). Les nombres s'écrivent sans guillemets.",
            commonMistake:
              "Oublier les guillemets autour d'un mot provoque une erreur `#NOM?`.",
          },
          {
            type: "table",
            caption: "Opérateurs utilisables dans le test logique d'un SI.",
            headers: ["Opérateur", "Signification", "Exemple"],
            rows: [
              ["=", "Égal à", 'C2="France"'],
              ["<>", "Différent de", 'C2<>"Annulée"'],
              ["> / >=", "Supérieur / Supérieur ou égal", "B2>=10"],
              ["< / <=", "Inférieur / Inférieur ou égal", "B2<100"],
            ],
            alignments: ["center", "left", "left"],
          },
        ],
      },
      {
        id: "exemple-simple-si",
        title: "Exemple concret : valider une note d'examen",
        blocks: [
          {
            type: "illustration",
            id: "fonction-si-example",
            alt: "Feuille Excel affichant la formule =SI(B2>=10; \"Admis\"; \"Refusé\") en C2 avec la cellule B2 entourée en bleu et les résultats Admis ou Refusé sur les lignes suivantes",
            caption:
              "En C2, la fonction SI teste si B2 est supérieur ou égal à 10, puis renvoie « Admis » ou « Refusé ».",
          },
          {
            type: "table",
            caption: "Décision automatique en C2:C5 selon la note obtenue en colonne B (seuil : 10).",
            showGridHeaders: true,
            formulaBar: { cell: "C2", content: '=SI(B2>=10; "Admis"; "Refusé")' },
            activeCell: "C2",
            headers: ["Candidat", "Note / 20", "Résultat"],
            rows: [
              ["Alice", "14,5", "Admis"],
              ["Karim", "8,5", "Refusé"],
              ["Claire", "12,0", "Admis"],
              ["Lucas", "10,0", "Admis"],
            ],
            alignments: ["left", "right", "left"],
            highlights: [
              { cell: "C2", tone: "result" },
              { cell: "C3", tone: "alert" },
              { cell: "C4", tone: "result" },
              { cell: "C5", tone: "result" },
            ],
          },
          {
            type: "paragraph",
            text: "Notez l'utilisation de `>=` : la note exacte de `10,0` (Lucas) est bien considérée comme admise.",
          },
        ],
      },
      {
        id: "combiner-et-ou",
        title: "Combiner plusieurs conditions avec ET et OU",
        blocks: [
          {
            type: "paragraph",
            text: "Lorsque la décision dépend de deux critères simultanés, placez `ET(...)` (toutes les conditions vraies) ou `OU(...)` (au moins une condition vraie) dans le premier argument de `SI`.",
          },
          {
            type: "formula",
            label: "Frais de port offerts si le montant >= 100 € ET le pays = France",
            formula: '=SI(ET(B2>=100; C2="France"); 0; 9,9)',
            result: "0 € si les deux conditions sont réunies, sinon 9,90 €",
          },
          {
            type: "demo",
            id: "logique-si-et-ou",
          },
        ],
      },
      {
        id: "plusieurs-paliers",
        title: "Gérer plusieurs paliers : SI imbriqués ou SI.CONDITIONS",
        blocks: [
          {
            type: "paragraph",
            text: "Pour classer une note en trois mentions (`Insuffisant`, `Satisfaisant`, `Très bien`), imbriquez un second `SI` dans la partie « si faux » du premier :",
          },
          {
            type: "formula",
            label: "SI imbriqués (compatible toutes versions d'Excel)",
            formula: '=SI(B2>=16; "Très bien"; SI(B2>=10; "Satisfaisant"; "Insuffisant"))',
            result: '"Très bien" dès 16, "Satisfaisant" de 10 à 15,99, "Insuffisant" sous 10',
          },
          {
            type: "formula",
            label: "Alternative plus lisible : SI.CONDITIONS (Excel 2019 / 365)",
            formula: '=SI.CONDITIONS(B2>=16; "Très bien"; B2>=10; "Satisfaisant"; VRAI; "Insuffisant")',
            explanation:
              "Excel teste chaque paire condition/résultat dans l'ordre. Le dernier test `VRAI` sert de cas par défaut.",
          },
          {
            type: "demo",
            id: "logique-si-conditions",
          },
        ],
      },
    ],
  },
  {
    slug: "somme-si-nb-si",
    title: "Compter et additionner selon des critères (NB.SI, SOMME.SI, .ENS)",
    description:
      "Calculer des effectifs et des montants filtrés sur un ou plusieurs critères sans trier ni modifier votre tableau source.",
    category: "fonctions-logiques",
    level: "Intermédiaire",
    order: 10,
    intro:
      "Les fonctions conditionnelles `NB.SI`, `SOMME.SI` et leurs versions multi-critères `.ENS` permettent de calculer instantanément un total ou un effectif ciblé sans filtrer manuellement le tableau.",
    sections: [
      {
        id: "tableau-commandes",
        title: "Tableau de données d'exemple",
        blocks: [
          {
            type: "table",
            caption: "Suivi des commandes par région (colonne B) et par statut (colonne C).",
            showGridHeaders: true,
            headers: ["Commande", "Région", "Statut", "Montant"],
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
              { cell: "B4", tone: "result" },
              { cell: "B5", tone: "result" },
            ],
          },
        ],
      },
      {
        id: "critere-unique",
        title: "Un seul critère : NB.SI et SOMME.SI",
        blocks: [
          {
            type: "formula",
            label: "Compter le nombre de commandes de la région Nord",
            formula: '=NB.SI(B2:B6; "Nord")',
            syntax: "=NB.SI(plage; critère)",
            result: "3",
            explanation:
              "Excel parcourt `B2:B6` et compte chaque cellule égale à `Nord`.",
          },
          {
            type: "formula",
            label: "Additionner le montant des commandes de la région Nord",
            formula: '=SOMME.SI(B2:B6; "Nord"; D2:D6)',
            syntax: "=SOMME.SI(plage_critère; critère; plage_somme)",
            result: "970 € (320 + 240 + 410)",
          },
          {
            type: "paragraph",
            text: "Vous pouvez aussi utiliser un critère numérique entre guillemets (`=NB.SI(D2:D6; \">200\")` renvoie `3`) ou pointer vers une cellule contenant le mot `Nord` (`=NB.SI(B2:B6; F2)`).",
          },
        ],
      },
      {
        id: "criteres-multiples",
        title: "Plusieurs critères : NB.SI.ENS et SOMME.SI.ENS",
        blocks: [
          {
            type: "paragraph",
            text: "Pour cumuler deux critères — région **Nord** et statut **Payée** — utilisez les fonctions `.ENS` :",
          },
          {
            type: "formula",
            label: "Montant des commandes du Nord déjà payées",
            formula: '=SOMME.SI.ENS(D2:D6; B2:B6; "Nord"; C2:C6; "Payée")',
            syntax: "=SOMME.SI.ENS(plage_somme; plage_critère1; critère1; plage_critère2; critère2)",
            result: "730 € (320 + 410)",
            commonMistake:
              "Dans `SOMME.SI.ENS`, la plage à additionner (`D2:D6`) se place toujours en **premier**, contrairement à `SOMME.SI` où elle est en dernier.",
          },
          {
            type: "formula",
            label: "Nombre de commandes du Nord déjà payées",
            formula: '=NB.SI.ENS(B2:B6; "Nord"; C2:C6; "Payée")',
            result: "2",
          },
          {
            type: "demo",
            id: "logique-somme-si-nb-si",
          },
        ],
      },
    ],
  },
  {
    slug: "gerer-erreurs-sierreur",
    title: "Comprendre et gérer les erreurs (#DIV/0!, #N/A, #VALEUR!, SIERREUR)",
    description:
      "Identifier rapidement la cause des messages d'erreur d'Excel et afficher une valeur propre grâce à SIERREUR.",
    category: "fonctions-logiques",
    level: "Intermédiaire",
    order: 11,
    intro:
      "Un message commençant par `#` dans une cellule est un diagnostic précis : il vous indique exactement pourquoi Excel n'a pas pu terminer le calcul.",
    sections: [
      {
        id: "principales-erreurs",
        title: "Les 6 erreurs les plus courantes et comment les corriger",
        blocks: [
          {
            type: "table",
            caption: "Guide pratique de diagnostic des erreurs Excel.",
            headers: ["Erreur", "Cause principale", "Correction"],
            rows: [
              [
                "#DIV/0!",
                "Division par zéro ou par une cellule vide.",
                "Vérifier le dénominateur ou sécuriser avec `SIERREUR`.",
              ],
              [
                "#N/A",
                "Valeur introuvable dans une fonction de recherche (`RECHERCHEV`, `EQUIV`…).",
                "Vérifier l'orthographe, les espaces en trop ou le format texte vs nombre.",
              ],
              [
                "#VALEUR!",
                "Opération mathématique impliquant du texte (ex. `=A2*B2` avec du texte en `A2`).",
                "Corriger le type de donnée ou utiliser `SOMME` qui ignore le texte.",
              ],
              [
                "#NOM?",
                "Nom de fonction mal écrit ou mot oublié sans guillemets.",
                "Vérifier l'orthographe française de la fonction et les guillemets.",
              ],
              [
                "#REF!",
                "Une cellule ou colonne utilisée dans la formule a été supprimée.",
                "Annuler la suppression (`Ctrl + Z`) ou réécrire la référence.",
              ],
              [
                "#NOMBRE!",
                "Calcul mathématiquement impossible (ex. racine carrée d'un nombre négatif).",
                "Vérifier les valeurs numériques en entrée.",
              ],
            ],
            alignments: ["left", "left", "left"],
          },
        ],
      },
      {
        id: "utiliser-sierreur",
        title: "Remplacer proprement une erreur attendue avec SIERREUR",
        blocks: [
          {
            type: "paragraph",
            text: "Lorsque l'erreur est normale sur un tableau encore en cours de saisie (par exemple une division par une quantité encore à zéro), la fonction `SIERREUR` affiche une valeur de secours propre :",
          },
          {
            type: "formula",
            label: "Calculer un prix moyen unitaire sans afficher #DIV/0!",
            formula: "=SIERREUR(C2/B2; 0)",
            syntax: "=SIERREUR(formule; valeur_si_erreur)",
            result: "Le quotient `C2/B2`, ou `0` si B2 vaut 0 ou est vide",
            commonMistake:
              "N'ajoutez `SIERREUR` qu'une fois votre formule validée : sinon elle masque aussi une faute de frappe `#NOM?`.",
          },
          {
            type: "demo",
            id: "logique-sierreur-avant-apres",
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CATÉGORIE : FONCTIONS DE RECHERCHE
  // =========================================================================
  {
    slug: "recherchev",
    title: "Relier deux tableaux avec RECHERCHEV",
    description:
      "Retrouver automatiquement un prix, un libellé ou une information dans une table de référence grâce à la recherche verticale.",
    category: "fonctions-recherche",
    level: "Intermédiaire",
    order: 12,
    featured: true,
    intro:
      "La fonction `RECHERCHEV` (Recherche Verticale) cherche un identifiant dans la **première colonne** d'un tableau et renvoie la valeur située sur la même ligne dans une autre colonne.",
    sections: [
      {
        id: "syntaxe-recherchev",
        title: "Les 4 arguments de RECHERCHEV",
        blocks: [
          {
            type: "formula",
            label: "Syntaxe complète",
            formula: "=RECHERCHEV(E2; $A$2:$C$5; 3; FAUX)",
            syntax: "=RECHERCHEV(valeur_cherchée; table_matrice; no_index_col; [valeur_proche])",
            commonMistake:
              "Oublier `FAUX` (ou `0`) en 4e argument : par défaut Excel fait une recherche approximative et renvoie un prix erroné si la table n'est pas triée.",
          },
          {
            type: "list",
            ordered: true,
            items: [
              "**`valeur_cherchée` :** le code ou l'identifiant connu (ici en `E2`).",
              "**`table_matrice` :** la plage du tableau de référence (`$A$2:$C$5`). La valeur cherchée doit être dans sa **1re colonne**.",
              "**`no_index_col` :** le numéro de colonne à renvoyer (`1`, `2`, `3`… à compter du début de la table).",
              "**`valeur_proche` :** indiquez presque toujours **`FAUX`** (correspondance exacte).",
            ],
          },
        ],
      },
      {
        id: "exemple-catalogue",
        title: "Exemple concret : retrouver le prix d'une référence",
        blocks: [
          {
            type: "illustration",
            id: "recherchev-example",
            alt: "Feuille Excel montrant =RECHERCHEV(E2; $A$2:$C$5; 3; FAUX) en F2 avec la référence cherchée E2 encadrée en bleu et la table catalogue A2:C5 encadrée en rouge",
            caption:
              "Excel cherche le contenu de E2 (REF-30) dans la 1re colonne de la zone rouge ($A$2:$C$5) et renvoie la 3e colonne : 45 €.",
          },
          {
            type: "table",
            caption:
              "Table catalogue en A1:C5. On tape REF-30 en E2 ; la formule en F2 lit la 3e colonne et renvoie 45 €.",
            showGridHeaders: true,
            formulaBar: { cell: "F2", content: "=RECHERCHEV(E2; $A$2:$C$5; 3; FAUX)" },
            activeCell: "F2",
            headers: ["Référence", "Désignation", "Prix HT", "", "Code cherché", "Prix trouvé"],
            rows: [
              ["REF-10", "Clavier mécanique", "79 €", "", "REF-30", "45 €"],
              ["REF-20", "Souris sans fil", "34 €", "", "", ""],
              ["REF-30", "Support écran", "45 €", "", "", ""],
              ["REF-40", "Webcam HD", "62 €", "", "", ""],
            ],
            alignments: ["left", "left", "right", "left", "left", "right"],
            highlights: [
              { cell: "A4", tone: "ref-blue", bold: true },
              { cell: "C4", tone: "result", bold: true },
              { cell: "E2", tone: "ref-blue", bold: true },
            ],
          },
          {
            type: "paragraph",
            text: "Les dollars sur `$A$2:$C$5` bloquent la table catalogue afin de pouvoir recopier la formule vers le bas pour d'autres lignes de commande.",
          },
        ],
      },
      {
        id: "pieges-recherchev",
        title: "Limites connues de RECHERCHEV",
        blocks: [
          {
            type: "list",
            items: [
              "**Impossible de chercher vers la gauche :** la colonne contenant l'identifiant doit toujours être la plus à gauche de la plage.",
              "**Sensible à l'insertion de colonnes :** si une colonne est insérée dans le catalogue, le numéro `3` n'est plus ajusté automatiquement.",
              "**Doublons :** seule la première ligne correspondante est renvoyée.",
            ],
          },
          {
            type: "demo",
            id: "recherche-recherchev-manquant",
          },
          {
            type: "paragraph",
            text: "Pour éviter ces limites, utilisez le duo `INDEX` + `EQUIV` ou la fonction moderne `RECHERCHEX` présentés dans les deux leçons suivantes.",
          },
        ],
      },
    ],
  },
  {
    slug: "index-equiv",
    title: "Aller plus loin avec INDEX et EQUIV",
    description:
      "Remplacer RECHERCHEV par le duo INDEX / EQUIV pour rechercher dans n'importe quelle direction et sécuriser vos tableaux.",
    category: "fonctions-recherche",
    level: "Intermédiaire",
    order: 13,
    intro:
      "Le duo `INDEX` + `EQUIV` fonctionne sur toutes les versions d'Excel et résout les deux limites de `RECHERCHEV` : il peut chercher vers la gauche et résiste à l'insertion de colonnes.",
    sections: [
      {
        id: "role-deux-fonctions",
        title: "Comprendre EQUIV puis INDEX séparément",
        blocks: [
          {
            type: "table",
            caption: "Catalogue en A1:C5 utilisé pour décomposer EQUIV puis INDEX.",
            showGridHeaders: true,
            headers: ["Référence", "Désignation", "Prix HT"],
            rows: [
              ["REF-10", "Clavier mécanique", "79 €"],
              ["REF-20", "Souris sans fil", "34 €"],
              ["REF-30", "Support écran", "45 €"],
              ["REF-40", "Webcam HD", "62 €"],
            ],
            alignments: ["left", "left", "right"],
            highlights: [
              { cell: "A4", tone: "ref-blue", bold: true },
              { cell: "C4", tone: "result", bold: true },
            ],
          },
          {
            type: "formula",
            label: "Étape 1 : EQUIV renvoie la position de la ligne",
            formula: '=EQUIV("REF-30"; $A$2:$A$5; 0)',
            result: "3",
            explanation:
              "Le `0` final impose une correspondance exacte. `REF-30` occupe la 3e position dans `A2:A5`.",
          },
          {
            type: "formula",
            label: "Étape 2 : INDEX extrait la 3e cellule de la colonne des prix",
            formula: "=INDEX($C$2:$C$5; 3)",
            result: "45 €",
          },
        ],
      },
      {
        id: "combiner-index-equiv",
        title: "Combiner INDEX et EQUIV dans une seule formule",
        blocks: [
          {
            type: "formula",
            label: "Retrouver le prix HT à partir de la référence en E2",
            formula: "=INDEX($C$2:$C$5; EQUIV(E2; $A$2:$A$5; 0))",
            result: "45 € (si E2 contient REF-30)",
            explanation:
              "Lisez la formule en français : « Dans les prix (`C2:C5`), donne-moi la valeur placée sur la ligne où `E2` apparaît dans les références (`A2:A5`) ».",
            commonMistake:
              "Les deux plages doivent commencer et finir sur les mêmes numéros de lignes (`2` à `5`), sinon tous les résultats seront décalés.",
          },
        ],
      },
      {
        id: "recherche-gauche",
        title: "Rechercher vers la gauche (impossible avec RECHERCHEV)",
        blocks: [
          {
            type: "formula",
            label: "Retrouver la Référence (colonne A) à partir de la Désignation (colonne B)",
            formula: '=INDEX($A$2:$A$5; EQUIV("Support écran"; $B$2:$B$5; 0))',
            result: "REF-30",
          },
          {
            type: "demo",
            id: "recherche-index-equiv-gauche",
          },
        ],
      },
    ],
  },
  {
    slug: "recherchex",
    title: "RECHERCHEX sur Excel : syntaxe et exemples pratiques",
    description:
      "Apprenez à utiliser RECHERCHEX dans Excel avec des formules expliquées, des tableaux d'exemple, la correspondance exacte par défaut et la gestion des valeurs introuvables.",
    category: "fonctions-recherche",
    level: "Avancé",
    order: 14,
    intro:
      "`RECHERCHEX` remplace avantageusement `RECHERCHEV` et `INDEX`/`EQUIV` sur les versions récentes d'Excel : plus courte, plus lisible et exacte par défaut.",
    sections: [
      {
        id: "syntaxe-recherchex",
        title: "Syntaxe de RECHERCHEX",
        blocks: [
          {
            type: "formula",
            label: "Retrouver un prix avec message personnalisé si la référence n'existe pas",
            formula: '=RECHERCHEX(E2; $A$2:$A$5; $C$2:$C$5; "Référence inconnue")',
            syntax: "=RECHERCHEX(valeur_cherchée; tableau_recherche; tableau_renvoyé; [si_non_trouvé])",
            result: '45 € si E2 = "REF-30", sinon "Référence inconnue"',
            explanation:
              "Plus besoin de préciser `FAUX` (la correspondance exacte est activée par défaut) ni d'envelopper la formule dans `SIERREUR`.",
          },
          {
            type: "demo",
            id: "recherche-recherchex-complet",
          },
          {
            type: "callout",
            variant: "version",
            title: "Compatibilité des versions d'Excel",
            text: "`RECHERCHEX` fonctionne dans Microsoft 365, Excel 2021, Excel 2024 et Excel pour le web. Pour des collègues sur Excel 2016 ou 2019, utilisez `INDEX` + `EQUIV`.",
          },
        ],
      },
      {
        id: "autres-atouts-recherchex",
        title: "Deux usages avancés très pratiques",
        blocks: [
          {
            type: "list",
            items: [
              "**Renvoyer plusieurs colonnes d'un coup :** indiquez `$B$2:$C$5` en 3e argument pour récupérer la désignation et le prix côte à côte.",
              "**Chercher la dernière occurrence (de bas en haut) :** ajoutez `0; -1` en 5e et 6e arguments pour obtenir la commande la plus récente d'un client.",
            ],
          },
          {
            type: "formula",
            label: "Récupérer la dernière date ou le dernier montant d'un historique",
            formula: '=RECHERCHEX(E2; $A$2:$A$50; $D$2:$D$50; "Aucun"; 0; -1)',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CATÉGORIE : TEXTE ET DATES
  // =========================================================================
  {
    slug: "fonctions-texte",
    title: "Manipuler et nettoyer du texte (GAUCHE, DROITE, STXT, SUPPRESPACE)",
    description:
      "Assembler des cellules avec &, supprimer les espaces invisibles après un import et découper un code structuré.",
    category: "texte-et-dates",
    level: "Intermédiaire",
    order: 15,
    intro:
      "Les exports logiciels contiennent souvent des espaces parasites ou des majuscules incohérentes qui bloquent les recherches et les tris. Quelques fonctions texte permettent de tout nettoyer proprement.",
    sections: [
      {
        id: "nettoyer-casse-espaces",
        title: "Nettoyer les espaces et harmoniser la casse",
        blocks: [
          {
            type: "table",
            caption: "Extrait de données brutes importées dans A1:C3.",
            showGridHeaders: true,
            headers: ["Nom brut", "Prénom brut", "Code dossier"],
            rows: [
              ["   dupont  ", "claire", "FR-2026-048"],
              ["MARTIN", " jean-luc ", "BE-2026-112"],
            ],
            alignments: ["left", "left", "left"],
          },
          {
            type: "table",
            caption: "Nettoyage appliqué à la ligne 2.",
            headers: ["Formule", "Résultat", "Action"],
            rows: [
              ["=SUPPRESPACE(A2)", "dupont", "Supprime les espaces avant, après et doubles"],
              ["=MAJUSCULE(SUPPRESPACE(A2))", "DUPONT", "Convertit en majuscules"],
              ["=NOMPROPRE(SUPPRESPACE(B2))", "Claire", "Met une majuscule au début de chaque mot"],
              ["=MINUSCULE(A3)", "martin", "Convertit en minuscules"],
            ],
            alignments: ["left", "left", "left"],
          },
        ],
      },
      {
        id: "assembler-texte",
        title: "Assembler du texte avec l'opérateur &",
        blocks: [
          {
            type: "formula",
            label: "Assembler Prénom + Nom proprement en une cellule",
            formula: '=NOMPROPRE(SUPPRESPACE(B2)) & " " & MAJUSCULE(SUPPRESPACE(A2))',
            result: "Claire DUPONT",
            explanation:
              "Le symbole `&` colle les morceaux de texte bout à bout ; `\" \"` insère un espace entre le prénom et le nom.",
          },
          {
            type: "demo",
            id: "texte-nettoyage-avant-apres",
          },
          {
            type: "paragraph",
            text: "Pour joindre toute une liste en ignorant les cellules vides (Excel 2019 / 365), utilisez `=JOINDRE.TEXTE(\", \"; VRAI; A2:A5)`.",
          },
        ],
      },
      {
        id: "extraire-caracteres",
        title: "Extraire un segment avec GAUCHE, STXT et DROITE",
        blocks: [
          {
            type: "demo",
            id: "texte-gauche-stxt-droite",
          },
          {
            type: "table",
            caption: "Découpage du code FR-2026-048 situé en cellule C2.",
            headers: ["Information extraite", "Formule", "Résultat"],
            rows: [
              ["Code pays (2 premiers caractères)", "=GAUCHE(C2; 2)", "FR"],
              ["Année (4 caractères à partir du 4e)", "=STXT(C2; 4; 4)", "2026"],
              ["Numéro (3 derniers caractères)", "=DROITE(C2; 3)", "048"],
              ["Nombre total de caractères", "=NBCAR(C2)", "11"],
            ],
            alignments: ["left", "left", "left"],
          },
        ],
      },
    ],
  },
  {
    slug: "dates-et-heures",
    title: "Calculer avec les dates et les heures",
    description:
      "Comprendre comment Excel stocke les dates et les durées, calculer des jours ouvrés et afficher des cumuls au-delà de 24 heures.",
    category: "texte-et-dates",
    level: "Intermédiaire",
    order: 16,
    intro:
      "Dans Excel, les dates sont des nombres entiers et les heures des fractions de journée. C'est ce qui permet de les additionner et de les soustraire directement.",
    sections: [
      {
        id: "stockage-dates-heures",
        title: "Comment Excel stocke les dates et les heures",
        blocks: [
          {
            type: "list",
            items: [
              "**Date = nombre de jours depuis le 01/01/1900** (qui vaut `1`). Ajouter `30` à une date ajoute simplement 30 jours.",
              "**Heure = fraction d'une journée :** `12:00` vaut `0,5` et `24:00` vaut `1`.",
            ],
          },
          {
            type: "callout",
            variant: "note",
            title: "Si une date s'affiche comme 46083",
            text: "La cellule est simplement au format `Standard` : sélectionnez-la et appliquez le format **Date courte** dans l'onglet `Accueil`.",
          },
        ],
      },
      {
        id: "calculs-dates",
        title: "Fonctions de dates indispensables",
        blocks: [
          {
            type: "table",
            caption: "Planning de projet : du lundi 02/03/2026 au vendredi 13/03/2026.",
            showGridHeaders: true,
            formulaBar: { cell: "D2", content: "=NB.JOURS.OUVRES(B2; C2)" },
            activeCell: "D2",
            headers: ["Tâche", "Date début", "Date fin", "Jours ouvrés"],
            rows: [
              ["Audit initial", "02/03/2026", "13/03/2026", "10"],
              ["Développement", "16/03/2026", "27/03/2026", "10"],
            ],
            alignments: ["left", "right", "right", "right"],
          },
          {
            type: "table",
            caption: "Principales formules de dates appliquées à la ligne 2.",
            headers: ["Objectif", "Formule", "Résultat"],
            rows: [
              ["Écart en jours calendaires", "=C2-B2", "11"],
              ["Jours ouvrés (lundi au vendredi, bornes incluses)", "=NB.JOURS.OUVRES(B2; C2)", "10"],
              ["Extraire l'année / le mois", "=ANNEE(B2) / =MOIS(B2)", "2026 / 3"],
              ["Date du jour dynamique", "=AUJOURDHUI()", "Date actuelle du PC"],
              ["Construire une date", "=DATE(2026; 3; 15)", "15/03/2026"],
            ],
            alignments: ["left", "left", "right"],
          },
        ],
      },
      {
        id: "cumul-heures",
        title: "Additionner plus de 24 heures sans remise à zéro",
        blocks: [
          {
            type: "paragraph",
            text: "La somme de cinq journées de `07:30` vaut `37:30`, mais le format horaire standard `hh:mm` affiche `13:30` car il repart à zéro passé 24 heures.",
          },
          {
            type: "steps",
            title: "Objectif : afficher 37:30 dans la cellule de total",
            items: [
              "Sélectionnez la cellule contenant `=SOMME(B2:B6)` et appuyez sur `Ctrl + 1`.",
              "Choisissez la catégorie **Personnalisée**.",
              "Saisissez le code `[h]:mm` puis validez avec **OK**.",
            ],
          },
          {
            type: "formula",
            label: "Code de format personnalisé pour les cumuls d'heures",
            formula: "[h]:mm",
            result: "37:30 (au lieu de 13:30)",
          },
          {
            type: "demo",
            id: "dates-calculs-et-heures",
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CATÉGORIE : TABLEAUX, TRI ET MISE EN FORME
  // =========================================================================
  {
    slug: "creer-un-tableau",
    title: "Créer et exploiter un tableau structuré (Ctrl + L)",
    description:
      "Transformer une plage en véritable tableau Excel pour profiter des références structurées, de la ligne de totaux et de l'extension automatique.",
    category: "tableaux",
    level: "Intermédiaire",
    order: 17,
    featured: true,
    intro:
      "Ajouter des bordures ne suffit pas à créer un « Tableau Excel ». La commande **Mettre sous forme de tableau** (`Ctrl + L`) transforme votre plage en un bloc intelligent qui grandit tout seul.",
    sections: [
      {
        id: "creer-tableau-etapes",
        title: "Convertir une plage en tableau Excel",
        blocks: [
          {
            type: "steps",
            title: "Objectif : créer un tableau structuré propre en 4 étapes",
            items: [
              "Vérifiez que chaque colonne possède un en-tête unique en ligne 1 et qu'aucune ligne/colonne totalement vide ne coupe les données.",
              "Cliquez dans une cellule du tableau puis appuyez sur `Ctrl + L` (ou `Ctrl + T`, ou encore **Accueil → Mettre sous forme de tableau**).",
              "Vérifiez que **Mon tableau comporte des en-têtes** est coché, puis validez.",
              "Dans l'onglet contextuel **Création de tableau** (en haut à gauche), remplacez `Tableau1` par un nom explicite comme `TabVentes`.",
            ],
          },
        ],
      },
      {
        id: "avantages-tableau",
        title: "Les 4 avantages clés au quotidien",
        blocks: [
          {
            type: "list",
            items: [
              "**Extension automatique :** saisissez une nouvelle ligne juste en dessous ; la mise en forme et les formules se recopient immédiatement.",
              "**Références structurées lisibles :** `=[@Quantité]*[@[Prix unitaire]]` au lieu de `=B2*C2`.",
              "**Plages dynamiques :** les formules externes (`=SOMME(TabVentes[Total HT])`), graphiques et TCD intègrent automatiquement les nouvelles lignes.",
              "**Ligne des totaux intégrée :** cochez **Ligne des totaux** dans l'onglet *Création de tableau* pour obtenir une somme qui respecte automatiquement les filtres.",
            ],
          },
          {
            type: "demo",
            id: "tableaux-structure-tabventes",
          },
          {
            type: "formula",
            label: "Totaliser une colonne du tableau depuis n'importe quelle feuille",
            formula: "=SOMME(TabVentes[Total HT])",
            explanation:
              "Même si vous ajoutez 500 lignes demain, cette formule reste toujours exacte sans jamais devoir modifier les numéros de lignes.",
          },
        ],
      },
    ],
  },
  {
    slug: "tri-filtres-validation",
    title: "Trier, filtrer et valider la saisie de données",
    description:
      "Classer une base sur plusieurs colonnes, filtrer sans supprimer et créer une liste déroulante contrôlée avec la validation des données.",
    category: "tableaux",
    level: "Intermédiaire",
    order: 18,
    intro:
      "Pour garder une base fiable, il faut savoir classer et isoler rapidement vos lignes (tri et filtres) tout en encadrant les saisies futures grâce aux listes déroulantes.",
    sections: [
      {
        id: "tri-multi-niveaux",
        title: "Effectuer un tri simple ou multi-niveaux",
        blocks: [
          {
            type: "steps",
            title: "Objectif : trier d'abord par Région (A à Z), puis par Montant décroissant",
            items: [
              "Cliquez dans une seule cellule du tableau (ne sélectionnez jamais une colonne isolée au risque de décaler vos lignes).",
              "Ouvrez **Données → Trier**.",
              "Choisissez *Trier par* `Région` (`De A à Z`), puis cliquez sur **Ajouter un niveau** : *Puis par* `Montant` (`Du plus grand au plus petit`).",
            ],
          },
        ],
      },
      {
        id: "filtres-efficaces",
        title: "Filtrer les lignes et additionner uniquement le visible",
        blocks: [
          {
            type: "paragraph",
            text: "Activez les filtres avec `Ctrl + Maj + L`. Les petites flèches dans les en-têtes permettent de masquer temporairement les lignes hors critères sans rien effacer.",
          },
          {
            type: "formula",
            label: "Additionner uniquement les lignes visibles après un filtre",
            formula: "=SOUS.TOTAL(9; D2:D100)",
            explanation:
              "Le code `9` demande une somme des seules cellules affichées (contrairement à `=SOMME(D2:D100)` qui continue d'inclure les lignes masquées par le filtre).",
          },
          {
            type: "demo",
            id: "tableaux-tri-filtre-soustotal",
          },
        ],
      },
      {
        id: "liste-deroulante",
        title: "Créer une liste déroulante (Validation des données)",
        blocks: [
          {
            type: "steps",
            title: "Objectif : limiter la saisie de la colonne Région aux 4 zones autorisées",
            items: [
              "Sur un onglet `Paramètres`, listez les valeurs autorisées en `A2:A5` (`Nord`, `Sud`, `Est`, `Ouest`).",
              "Sélectionnez les cellules de votre colonne `Région` à contrôler.",
              "Ouvrez **Données → Validation des données**, choisissez **Autoriser : Liste**, puis indiquez `=Paramètres!$A$2:$A$5` dans **Source**.",
            ],
          },
          {
            type: "illustration",
            id: "data-validation-dialog",
            alt: "Fenêtre Validation des données d'Excel configurée sur Autoriser Liste avec la source =Paramètres!$A$2:$A$5 et aperçu de la liste déroulante dans la cellule B2",
            caption:
              "Configuration de la boîte Validation des données et menu déroulant obtenu dans la cellule.",
          },
        ],
      },
    ],
  },
  {
    slug: "mise-en-forme-conditionnelle",
    title: "Mettre en évidence des valeurs avec la mise en forme conditionnelle",
    description:
      "Colorer automatiquement des cellules selon un seuil, repérer les doublons et mettre en surbrillance toute une ligne grâce à une formule.",
    category: "tableaux",
    level: "Intermédiaire",
    order: 19,
    intro:
      "La mise en forme conditionnelle change automatiquement la couleur ou le style d'une cellule dès qu'elle remplit une règle. Dès que le chiffre évolue, le visuel s'adapte tout seul.",
    sections: [
      {
        id: "regles-predefinies",
        title: "Les règles prédéfinies les plus utiles",
        blocks: [
          {
            type: "paragraph",
            text: "Sélectionnez vos données puis ouvrez **Accueil → Mise en forme conditionnelle** :",
          },
          {
            type: "list",
            items: [
              "**Règles de mise en surbrillance :** signaler un stock inférieur à `10` ou repérer immédiatement les **Valeurs en double** dans une liste de codes.",
              "**Barres de données :** afficher une jauge proportionnelle dans chaque cellule numérique.",
              "**Nuances de couleurs :** visualiser en un clin d'œil les valeurs hautes et basses d'un tableau.",
            ],
          },
          {
            type: "demo",
            id: "tableaux-mfc-regles-visuelles",
          },
        ],
      },
      {
        id: "regle-formule-ligne-entiere",
        title: "Colorer toute une ligne selon le statut d'une cellule",
        blocks: [
          {
            type: "steps",
            title: "Objectif : colorer en rouge pâle toute la ligne dès que la colonne D vaut « En retard »",
            items: [
              "Sélectionnez toutes les lignes de données **sans les en-têtes** : `A2:D10`.",
              "Ouvrez **Mise en forme conditionnelle → Nouvelle règle**.",
              "Choisissez **Utiliser une formule pour déterminer pour quelles cellules le format sera appliqué**.",
              "Saisissez `=$D2=\"En retard\"`, cliquez sur **Format…** pour choisir un remplissage rouge très pâle, puis validez.",
            ],
          },
          {
            type: "illustration",
            id: "conditional-formatting-rule",
            alt: "Règle de mise en forme conditionnelle Excel par formule =$D2=\"En retard\" colorant toute la ligne 3 en rouge pâle",
            caption:
              "Le signe $ bloque la colonne D afin que toutes les colonnes de la ligne 3 vérifient le statut en D3.",
          },
          {
            type: "formula",
            label: "Formule de la règle conditionnelle",
            formula: '=$D2="En retard"',
            commonMistake:
              "Écrire `=$D$2=\"En retard\"` (avec deux dollars) fige la ligne 2 : tout le tableau s'allumerait ou resterait blanc selon la seule cellule `D2`.",
          },
        ],
      },
    ],
  },
];
