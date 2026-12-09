import type { Lesson } from "../types";

export const beginnerLessons: Lesson[] = [
  // =========================================================================
  // CATÉGORIE : BASES D'EXCEL (4 cours)
  // =========================================================================
  {
    slug: "decouvrir-excel",
    title: "Découvrir l'interface et le vocabulaire d'Excel",
    description:
      "Repérer les zones essentielles de l'écran Excel (ruban, zone Nom, barre de formule, grille, onglets) et lire les coordonnées d'une cellule.",
    category: "bases",
    level: "Débutant",
    order: 1,
    featured: true,
    intro:
      "Avant de construire un tableau ou d'écrire une formule, quelques repères visuels suffisent pour comprendre comment s'organise la fenêtre de Microsoft Excel.",
    sections: [
      {
        id: "interface-excel",
        title: "Les 5 zones principales de l'écran Excel",
        blocks: [
          {
            type: "paragraph",
            text: "Lorsque vous ouvrez un fichier Excel (appelé **classeur**, extension `.xlsx`), la fenêtre s'organise toujours autour des cinq zones numérotées ci-dessous :",
          },
          {
            type: "illustration",
            id: "excel-interface",
            alt: "Schéma annoté de l'interface Microsoft Excel montrant le Ruban, la Zone Nom, la barre de formule, la cellule active D2 et les onglets de feuilles en bas",
            caption:
              "Repères principaux de la fenêtre Excel : la cellule D2 affiche le résultat (14,00 €) tandis que la barre de formule montre le calcul (=B2*C2).",
          },
          {
            type: "list",
            ordered: true,
            items: [
              "**Le Ruban (en haut) :** regroupe les commandes par onglets (`Accueil`, `Insertion`, `Mise en page`, `Formules`, `Données`, `Affichage`).",
              "**La Zone Nom (à gauche) :** affiche l'adresse de la cellule actuellement sélectionnée, ici `D2`.",
              "**La Barre de formule (`fx`) :** montre le contenu réel de la cellule active. Pour un calcul, elle affiche la formule (`=B2*C2`), alors que la cellule affiche son résultat (`14,00 €`).",
              "**La Grille :** composée de colonnes repérées par des lettres (`A`, `B`, `C`…) et de lignes numérotées (`1`, `2`, `3`…).",
              "**Les onglets de feuilles (en bas) :** un même classeur peut contenir plusieurs feuilles (`Ventes`, `Catalogue`, etc.).",
            ],
          },
        ],
      },
      {
        id: "coordonnees-cellules",
        title: "Lire l'adresse d'une cellule et d'une plage",
        blocks: [
          {
            type: "paragraph",
            text: "Chaque case de la grille est une **cellule**. Son adresse associe toujours la lettre de sa colonne suivie du numéro de sa ligne.",
          },
          {
            type: "table",
            caption:
              "Exemple de grille Excel : la cellule active C2 est entourée en vert et contient 3,50 €.",
            showGridHeaders: true,
            formulaBar: { cell: "C2", content: "3,5" },
            activeCell: "C2",
            headers: ["Article", "Quantité", "Prix unitaire"],
            rows: [
              ["Cahier A4", "4", "3,50 €"],
              ["Ramette papier", "2", "6,00 €"],
              ["Classeur", "3", "4,20 €"],
            ],
            alignments: ["left", "right", "right"],
          },
          {
            type: "paragraph",
            text: "Dans cette grille, `A1` contient `Article`, `B2` contient `4` et `C3` contient `6,00 €`. Un bloc rectangulaire de cellules contiguës s'appelle une **plage** et se note avec deux-points `:` entre la première et la dernière cellule : **`A1:C4`** désigne tout le tableau.",
          },
        ],
      },
      {
        id: "gerer-feuilles",
        title: "Manipuler les feuilles d'un classeur",
        blocks: [
          {
            type: "steps",
            title: "Manipulations courantes sur les onglets (en bas de la fenêtre)",
            items: [
              "**Ajouter une feuille :** cliquez sur le bouton `+` à droite des onglets.",
              "**Renommer une feuille :** double-cliquez sur son nom (`Feuil1`), saisissez un nom court (`Ventes`) et validez avec `Entrée`.",
              "**Déplacer une feuille :** cliquez sur son onglet et faites-le glisser vers la gauche ou la droite.",
              "**Supprimer une feuille :** faites un clic droit sur l'onglet puis choisissez **Supprimer** (attention : cette action ne peut pas être annulée avec `Ctrl + Z`).",
            ],
          },
          {
            type: "callout",
            variant: "tip",
            title: "Raccourcis clavier utiles dès le premier jour",
            text: "`Ctrl + Z` annule la dernière action, `Ctrl + S` enregistre le classeur, `Ctrl + Flèche` saute au bord d'un tableau et `Ctrl + Début` ramène le curseur en `A1`.",
          },
        ],
      },
    ],
  },
  {
    slug: "cellules-lignes-colonnes",
    title: "Manipuler les cellules, lignes et colonnes",
    description:
      "Sélectionner une plage ou une colonne, ajuster la largeur automatiquement, insérer/supprimer des lignes et figer la ligne d'en-tête.",
    category: "bases",
    level: "Débutant",
    order: 2,
    intro:
      "Avant de mettre en forme un tableau, il faut savoir sélectionner rapidement les bonnes cellules, éviter les textes tronqués et garder ses en-têtes visibles lors du défilement.",
    sections: [
      {
        id: "selectionner-plages",
        title: "Sélectionner efficacement des cellules",
        blocks: [
          {
            type: "table",
            caption:
              "Exemple de sélection de la plage B2:B4 (en vert pâle) afin d'appliquer un format ou un calcul sur les quantités.",
            showGridHeaders: true,
            selectedRange: "B2:B4",
            headers: ["Article", "Quantité", "Prix unitaire"],
            rows: [
              ["Cahier A4", "4", "3,50 €"],
              ["Ramette papier", "2", "6,00 €"],
              ["Classeur", "3", "4,20 €"],
            ],
            alignments: ["left", "right", "right"],
          },
          {
            type: "list",
            items: [
              "**Sélectionner une plage :** cliquez au centre de la première cellule (`B2`), maintenez le bouton gauche et glissez jusqu'à `B4` (attention à ne pas cliquer sur la bordure ou le petit carré vert).",
              "**Sélectionner une colonne ou une ligne entière :** cliquez directement sur la lettre de colonne (`B`) ou le numéro de ligne (`2`).",
              "**Sélectionner plusieurs zones séparées :** sélectionnez la première plage, maintenez la touche `Ctrl` enfoncée, puis sélectionnez les autres.",
              "**Sélectionner tout un tableau d'un coup :** cliquez dans une cellule du tableau puis appuyez sur `Ctrl + A`.",
            ],
          },
        ],
      },
      {
        id: "inserer-supprimer-redimensionner",
        title: "Redimensionner, insérer et supprimer des lignes ou colonnes",
        blocks: [
          {
            type: "steps",
            title: "Objectif : ajuster la largeur d'une colonne qui coupe le texte ou affiche ###",
            items: [
              "Placez le curseur de la souris sur le trait vertical qui sépare deux lettres de colonnes (par exemple entre `A` et `B`).",
              "Lorsque le curseur prend la forme d'une double flèche horizontale, **double-cliquez** : Excel ajuste automatiquement la colonne au contenu le plus large.",
              "Pour insérer une ligne au-dessus de la ligne 4, faites un **clic droit sur le numéro `4`** puis cliquez sur **Insérer** (même principe sur la lettre de colonne pour insérer ou supprimer une colonne).",
            ],
          },
          {
            type: "callout",
            variant: "warning",
            title: "Évitez de fusionner des cellules dans un tableau de données",
            text: "Le bouton « Fusionner et centrer » perturbe les tris, les filtres et les formules de colonne. Réservez-le éventuellement à un titre isolé au-dessus du tableau, jamais à l'intérieur des lignes de données.",
          },
        ],
      },
      {
        id: "figer-volets",
        title: "Figer les en-têtes sur un long tableau",
        blocks: [
          {
            type: "paragraph",
            text: "Lorsque votre tableau dépasse la hauteur de l'écran, figer la première ligne permet de garder le titre des colonnes constamment visible en descendant.",
          },
          {
            type: "steps",
            title: "Objectif : maintenir la ligne 1 visible pendant le défilement",
            items: [
              "Cliquez sur l'onglet **Affichage** du ruban.",
              "Cliquez sur **Figer les volets**.",
              "Choisissez **Figer la ligne supérieure**.",
            ],
          },
          {
            type: "paragraph",
            text: "Pour figer à la fois la ligne 1 et la colonne A, sélectionnez la cellule `B2` (juste en dessous de la ligne et juste à droite de la colonne à figer), puis cliquez sur **Affichage → Figer les volets → Figer les volets**.",
          },
        ],
      },
    ],
  },
  {
    slug: "bordures-et-mise-en-forme",
    title: "Tableaux, bordures et couleurs de fond",
    description:
      "Appliquer des bordures propres (quadrillage complet, contour extérieur, ligne de total) et structurer visuellement un tableau Excel.",
    category: "bases",
    level: "Débutant",
    order: 3,
    featured: true,
    intro:
      "Le quadrillage gris affiché par défaut dans Excel sert uniquement de repère à l'écran : il ne s'imprime pas. Pour rendre un tableau lisible et structuré, on applique de vraies bordures et une mise en forme sobre.",
    sections: [
      {
        id: "appliquer-toutes-bordures",
        title: "Appliquer toutes les bordures à un tableau",
        blocks: [
          {
            type: "steps",
            title: "Objectif : quadriller chaque cellule de la plage A1:D4",
            items: [
              "Sélectionnez l'ensemble des cellules de votre tableau (`A1:D4`).",
              "Dans l'onglet **Accueil**, groupe **Police**, cliquez sur la petite flèche à droite de l'icône **Bordures** (`田`).",
              "Cliquez sur **Toutes les bordures**.",
            ],
          },
          {
            type: "illustration",
            id: "ribbon-borders",
            alt: "Menu déroulant Bordures dans l'onglet Accueil (groupe Police) d'Excel avec les options Toutes les bordures, Bordures extérieures et Aucune bordure",
            caption:
              "Accès au menu Bordures depuis l'onglet Accueil (groupe Police) : choisissez le tracé adapté à votre sélection.",
          },
          {
            type: "paragraph",
            text: "Voici le résultat obtenu sur la plage `A1:D4` après avoir cliqué sur **Toutes les bordures** :",
          },
          {
            type: "table",
            caption: "Résultat avec l'option « Toutes les bordures » sur A1:D4.",
            showGridHeaders: true,
            borderPreset: "all-borders",
            headers: ["Article", "Quantité", "Prix unitaire", "Montant"],
            rows: [
              ["Clavier", "2", "35 €", "70 €"],
              ["Souris", "3", "20 €", "60 €"],
              ["Écran", "1", "180 €", "180 €"],
            ],
            alignments: ["left", "right", "right", "right"],
          },
        ],
      },
      {
        id: "bordures-exterieures-effacer",
        title: "Bordures extérieures et suppression des bordures",
        blocks: [
          {
            type: "paragraph",
            text: "Si vous souhaitez uniquement encadrer le tour d'un bloc sans tracer les traits internes, sélectionnez la plage, cliquez sur **Aucune bordure** pour repartir de zéro, puis choisissez **Bordures extérieures** (ou **Bordures extérieures épaisses**).",
          },
          {
            type: "table",
            caption: "Résultat avec l'option « Bordures extérieures » uniquement.",
            showGridHeaders: true,
            borderPreset: "outer-box",
            headers: ["Article", "Quantité", "Prix unitaire", "Montant"],
            rows: [
              ["Clavier", "2", "35 €", "70 €"],
              ["Souris", "3", "20 €", "60 €"],
              ["Écran", "1", "180 €", "180 €"],
            ],
            alignments: ["left", "right", "right", "right"],
          },
        ],
      },
      {
        id: "presentation-propre-tableau",
        title: "Finaliser la présentation : en-tête, alignement et ligne de total",
        blocks: [
          {
            type: "paragraph",
            text: "Un tableau professionnel combine des bordures fines avec un fond très léger sur les en-têtes et un trait net au-dessus de la ligne de total :",
          },
          {
            type: "table",
            caption:
              "Présentation soignée : en-têtes en gras sur fond vert pâle, montants alignés à droite et ligne Total bien séparée.",
            showGridHeaders: true,
            borderPreset: "table-clean",
            headers: ["Article", "Quantité", "Prix unitaire", "Montant"],
            rows: [
              ["Clavier", "2", "35,00 €", "70,00 €"],
              ["Souris", "3", "20,00 €", "60,00 €"],
              ["Écran", "1", "180,00 €", "180,00 €"],
              ["Total HT", "6", "", "310,00 €"],
            ],
            alignments: ["left", "right", "right", "right"],
          },
          {
            type: "list",
            items: [
              "**Couleur de remplissage :** utilisez une teinte très douce (icône pot de peinture) uniquement sur la ligne d'en-tête et éventuellement la ligne de total.",
              "**Couleur et style de trait :** pour des bordures grises plus discrètes que le noir pur, ouvrez le bas du menu Bordures → **Autres bordures** (`Ctrl + 1`, onglet *Bordure*).",
              "**Reproduire un style :** sélectionnez une cellule bien mise en forme, cliquez sur le pinceau (**Reproduire la mise en forme**) puis cliquez sur les cellules cibles.",
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "saisie-mise-en-forme",
    title: "Format des cellules : nombres, euros, pourcentages et dates",
    description:
      "Distinguer valeur stockée et format d'affichage, appliquer les formats Monétaire, Pourcentage et Date, et éviter les erreurs de saisie.",
    category: "bases",
    level: "Débutant",
    order: 4,
    intro:
      "Dans Excel, ce que vous voyez dans une cellule (son format) est indépendant de la valeur réellement enregistrée. Comprendre cette séparation garantit des calculs toujours justes.",
    sections: [
      {
        id: "types-donnees",
        title: "Reconnaître immédiatement le type d'une donnée saisie",
        blocks: [
          {
            type: "paragraph",
            text: "Sans aucun alignement manuel, Excel place automatiquement le texte à gauche et les nombres/dates à droite. C'est un excellent indicateur pour repérer une erreur de saisie :",
          },
          {
            type: "table",
            caption: "Comportement par défaut d'Excel selon le type de valeur.",
            headers: ["Type", "Saisie correcte", "Alignement automatique", "Utilisable en calcul ?"],
            rows: [
              ["Texte", "Facture 2026", "À gauche", "Non"],
              ["Nombre", "1250,5", "À droite", "Oui"],
              ["Date", "14/05/2026", "À droite", "Oui"],
            ],
            alignments: ["left", "left", "left", "center"],
          },
          {
            type: "callout",
            variant: "warning",
            title: "Utilisez la virgule décimale et ne tapez pas le symbole € à la main",
            text: "Sur Excel en français, tapez `12,5` (avec une virgule, jamais un point `12.5`) et n'ajoutez pas `€` au clavier avec une unité texte : appliquez le format **Monétaire** ensuite.",
          },
        ],
      },
      {
        id: "formats-nombres",
        title: "Appliquer un format depuis le groupe Nombre",
        blocks: [
          {
            type: "illustration",
            id: "ribbon-number-format",
            alt: "Groupe Nombre de l'onglet Accueil dans Excel montrant la liste déroulante Monétaire et les boutons euro, pourcentage, séparateur de milliers et décimales",
            caption:
              "Le groupe Nombre (onglet Accueil) permet de choisir le format d'affichage en un clic.",
          },
          {
            type: "table",
            caption: "Différents affichages obtenus sans modifier la valeur numérique stockée.",
            headers: ["Valeur saisie", "Format appliqué", "Affichage dans la cellule"],
            rows: [
              ["1450", "Monétaire (2 décimales)", "1 450,00 €"],
              ["0,185", "Pourcentage (1 décimale)", "18,5 %"],
              ["15/09/2026", "Date longue", "mardi 15 septembre 2026"],
              ["12500", "Nombre avec séparateur de milliers", "12 500"],
            ],
            alignments: ["right", "left", "right"],
          },
          {
            type: "paragraph",
            text: "**Astuce sur les pourcentages :** si la cellule contient déjà `0,185`, cliquer sur `%` affiche `18,5 %`. Si la cellule est encore vide et que vous cliquez d'abord sur `%`, tapez directement `18,5`.",
          },
        ],
      },
      {
        id: "format-personnalise-rapide",
        title: "Accéder à toutes les options de format (Ctrl + 1)",
        blocks: [
          {
            type: "steps",
            title: "Objectif : personnaliser l'affichage d'une plage de cellules",
            items: [
              "Sélectionnez les cellules concernées.",
              "Appuyez sur `Ctrl + 1` (ou faites un clic droit → **Format de cellule**).",
              "Dans l'onglet **Nombre**, choisissez la catégorie (`Monétaire`, `Comptabilité`, `Date`, `Pourcentage`) et réglez le nombre de décimales.",
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CATÉGORIE : FORMULES ET CALCULS (4 cours)
  // =========================================================================
  {
    slug: "recopie-incrementee",
    title: "Utiliser la recopie incrémentée (poignée de recopie)",
    description:
      "Générer automatiquement des séries de mois, jours, dates ou numéros et recopier des formules vers le bas en un geste.",
    category: "formules",
    level: "Débutant",
    order: 5,
    featured: true,
    intro:
      "La poignée de recopie — le petit carré vert situé en bas à droite de la cellule sélectionnée — est l'un des plus gros gains de temps d'Excel. Elle permet de prolonger des séries logiques et de recopier des formules sur des centaines de lignes.",
    sections: [
      {
        id: "poignee-de-recopie",
        title: "Générer une série de mois, de jours ou de dates",
        blocks: [
          {
            type: "steps",
            title: "Objectif : créer les mois de Janvier à Mai sans les taper un par un",
            items: [
              "Saisissez `Janvier` dans la cellule `A2` puis validez avec `Entrée`.",
              "Sélectionnez à nouveau `A2` et approchez la souris du **petit carré vert** en bas à droite : le curseur devient une **croix noire fine (`+`)**.",
              "Maintenez le bouton gauche enfoncé et glissez vers le bas jusqu'à la cellule `A6`, puis relâchez.",
            ],
          },
          {
            type: "illustration",
            id: "fill-handle",
            alt: "Démonstration dans Excel de la poignée de recopie incrémentée tirée depuis Janvier en A2 jusqu'à Mai en A6",
            caption:
              "En tirant le petit carré vert vers le bas, Excel complète automatiquement Février, Mars, Avril et Mai.",
          },
          {
            type: "paragraph",
            text: "Le même geste fonctionne avec les jours de la semaine (`Lundi` → `Mardi`, `Mercredi`…), les dates (`01/03/2026` → `02/03/2026`, `03/03/2026`…) ou un texte suivi d'un numéro (`Trimestre 1` → `Trimestre 2`, `Trimestre 3`…).",
          },
        ],
      },
      {
        id: "suites-numeriques",
        title: "Créer une suite numérique (1, 2, 3… ou de 10 en 10)",
        blocks: [
          {
            type: "paragraph",
            text: "Si vous ne saisissez qu'un seul chiffre (par exemple `1`) et que vous tirez la poignée, Excel recopie `1, 1, 1…`. Pour lui indiquer un **pas d'incrémentation**, donnez-lui les deux premières valeurs :",
          },
          {
            type: "table",
            caption: "Exemples de séries reconnues en sélectionnant les 2 premières cellules avant de tirer.",
            headers: ["Cellule 1", "Cellule 2", "Résultat après recopie vers le bas"],
            rows: [
              ["1", "2", "1, 2, 3, 4, 5…"],
              ["10", "20", "10, 20, 30, 40, 50…"],
              ["01/01/2026", "08/01/2026", "Toutes les semaines (+7 jours)"],
              ["REF-001", "REF-002", "REF-001, REF-002, REF-003, REF-004…"],
            ],
            alignments: ["left", "left", "left"],
          },
          {
            type: "callout",
            variant: "tip",
            title: "Double-clic rapide sur la poignée de recopie",
            text: "Si une colonne remplie se trouve juste à gauche de votre cellule (ou de votre formule), **double-cliquez** directement sur le carré vert au lieu de tirer : Excel recopie instantanément jusqu'à la dernière ligne remplie.",
          },
        ],
      },
    ],
  },
  {
    slug: "premieres-formules",
    title: "Écrire ses premières formules de calcul",
    description:
      "Démarrer une formule par =, utiliser les opérateurs (+, -, *, /, ^), relier des cellules et comprendre l'ordre des priorités.",
    category: "formules",
    level: "Débutant",
    order: 6,
    featured: true,
    intro:
      "Toute la force d'Excel vient des formules dynamiques : en calculant à partir des adresses de cellules plutôt que de chiffres figés, vos totaux se mettent à jour automatiquement dès qu'une quantité ou un prix change.",
    sections: [
      {
        id: "regle-signe-egal",
        title: "Structure d'une formule de calcul",
        blocks: [
          {
            type: "paragraph",
            text: "Commencez **toujours** une formule par le signe `=`. Sans lui, Excel considère ce que vous tapez comme du simple texte.",
          },
          {
            type: "formula",
            label: "Exemples de calculs directs",
            formula: "=45-32",
            result: "13",
            explanation:
              "Avec des parenthèses pour forcer l'ordre du calcul : `=(45-32)*2` donne `26`, alors que `=45-32*2` donne `-19` car la multiplication passe avant la soustraction.",
          },
          {
            type: "table",
            caption: "Les cinq opérateurs arithmétiques disponibles dans Excel.",
            headers: ["Opérateur", "Opération", "Exemple avec cellules", "Résultat (si B2=12 et C2=3)"],
            rows: [
              ["+", "Addition", "=B2+C2", "15"],
              ["-", "Soustraction", "=B2-C2", "9"],
              ["*", "Multiplication", "=B2*C2", "36"],
              ["/", "Division", "=B2/C2", "4"],
              ["^", "Puissance", "=B2^2", "144"],
            ],
            alignments: ["center", "left", "left", "right"],
          },
        ],
      },
      {
        id: "exemple-panier",
        title: "Calculer avec des cellules : exemple d'un bon de commande",
        blocks: [
          {
            type: "paragraph",
            text: "Plutôt que d'écrire `=2*35`, cliquez sur les cellules concernées après avoir tapé `=`. Excel colore chaque référence pour vous aider à vérifier votre calcul :",
          },
          {
            type: "illustration",
            id: "formula-bar-calc",
            alt: "Barre de formule affichant =B2*C2 avec la cellule B2 entourée en bleu et C2 en rouge dans la grille Excel",
            caption:
              "En mode saisie dans D2, Excel entoure B2 en bleu et C2 en rouge. Appuyez sur Entrée pour valider.",
          },
          {
            type: "steps",
            title: "Objectif : calculer le Total HT de chaque ligne en colonne D",
            items: [
              "Cliquez dans la cellule `D2` et tapez `=`.",
              "Cliquez sur `B2`, tapez `*`, puis cliquez sur `C2` (la cellule contient `=B2*C2`).",
              "Appuyez sur `Entrée` : `D2` affiche **`70 €`**.",
              "Tirez la poignée de recopie de `D2` jusqu'en `D4` pour calculer automatiquement les lignes suivantes.",
            ],
          },
          {
            type: "table",
            caption: "Vue des formules recopiées (colonne D) et des résultats affichés dans Excel (colonne E pour comparaison).",
            showGridHeaders: true,
            formulaBar: { cell: "D2", content: "=B2*C2" },
            activeCell: "D2",
            headers: ["Produit", "Quantité", "Prix unitaire", "Formule saisie", "Résultat affiché"],
            rows: [
              ["Clavier", "2", "35 €", "=B2*C2", "70 €"],
              ["Souris", "3", "20 €", "=B3*C3", "60 €"],
              ["Écran", "1", "180 €", "=B4*C4", "180 €"],
            ],
            alignments: ["left", "right", "right", "left", "right"],
            highlights: [
              { cell: "E2", tone: "result" },
              { cell: "E3", tone: "result" },
              { cell: "E4", tone: "result" },
            ],
          },
          {
            type: "paragraph",
            text: "Si vous remplacez la quantité `2` en `B2` par `4`, la cellule `D2` se recalcule instantanément et affiche `140 €`, sans toucher à la formule.",
          },
        ],
      },
    ],
  },
  {
    slug: "references-de-cellules",
    title: "Comprendre les références relatives, absolues et mixtes ($)",
    description:
      "Maîtriser le signe dollar ($) et la touche F4 pour bloquer une cellule, une ligne ou une colonne lors de la recopie d'une formule.",
    category: "formules",
    level: "Débutant",
    order: 7,
    featured: true,
    intro:
      "Lorsque vous recopiez une formule vers le bas ou vers la droite, Excel décale automatiquement les références de cellules. Comprendre quand les laisser libres et quand les bloquer avec `$` évite la majorité des erreurs de calcul.",
    sections: [
      {
        id: "reference-relative",
        title: "La référence relative (sans $)",
        blocks: [
          {
            type: "paragraph",
            text: "Lorsque vous écrivez `=B2*C2` en `D2` et que vous tirez la formule en `D3`, elle devient `=B3*C3`. Les références s'adaptent ligne par ligne : ce sont des **références relatives**, le comportement par défaut d'Excel.",
          },
        ],
      },
      {
        id: "reference-absolue",
        title: "La référence absolue ($E$1) : bloquer une cellule unique",
        blocks: [
          {
            type: "paragraph",
            text: "Imaginons un taux de TVA unique (`20 %`) saisi une seule fois en cellule `E1`. Nous voulons calculer le prix TTC en colonne `C` pour chaque produit :",
          },
          {
            type: "table",
            caption:
              "Le taux de TVA est isolé en E1 (surligné en bleu). On le fige avec $E$1 dans la formule en C2.",
            showGridHeaders: true,
            formulaBar: { cell: "C2", content: "=B2*(1+$E$1)" },
            activeCell: "C2",
            headers: ["Produit", "Prix HT", "Formule (Prix TTC)", "Résultat", "20 %"],
            rows: [
              ["Bureau", "250 €", "=B2*(1+$E$1)", "→ 300 €", ""],
              ["Chaise", "120 €", "=B3*(1+$E$1)", "→ 144 €", ""],
              ["Lampe", "40 €", "=B4*(1+$E$1)", "→ 48 €", ""],
            ],
            alignments: ["left", "right", "left", "right", "right"],
            highlights: [
              { cell: "E1", tone: "ref-blue", bold: true },
              { cell: "D2", tone: "result" },
              { cell: "D3", tone: "result" },
              { cell: "D4", tone: "result" },
            ],
          },
          {
            type: "formula",
            label: "Formule correcte en C2 (recopiée jusqu'en C4)",
            formula: "=B2*(1+$E$1)",
            result: "300 € en C2, 144 € en C3, 48 € en C4",
            explanation:
              "Le premier `$` fige la colonne `E`, le second `$` fige la ligne `1`. En descendant, `B2` devient `B3` puis `B4`, mais `$E$1` reste bloqué sur la TVA.",
            commonMistake:
              "Si vous écrivez `=B2*(1+E1)` sans dollars, la ligne suivante devient `=B3*(1+E2)`. Comme `E2` est vide, la TVA n'est plus appliquée.",
          },
          {
            type: "callout",
            variant: "tip",
            title: "Raccourci clavier F4",
            text: "Dans la barre de formule, placez le curseur sur `E1` puis appuyez sur la touche `F4` (ou `Fn + F4` sur ordinateur portable) pour basculer automatiquement : `E1` → `$E$1` → `E$1` → `$E1`.",
          },
        ],
      },
      {
        id: "references-mixtes",
        title: "Les références mixtes ($A2 et B$1) pour un tableau à double entrée",
        blocks: [
          {
            type: "paragraph",
            text: "Une **référence mixte** ne fige qu'un seul axe : la colonne (`$A2`) ou la ligne (`B$1`). Elle permet de remplir toute une grille de remises avec une seule formule :",
          },
          {
            type: "table",
            caption:
              "Grille de prix remisés : tarifs de base en colonne A (bloquée par $A2) et remises en ligne 1 (bloquée par B$1).",
            showGridHeaders: true,
            formulaBar: { cell: "B2", content: "=$A2*(1-B$1)" },
            activeCell: "B2",
            headers: ["Tarif / Remise", "5 %", "10 %", "15 %"],
            rows: [
              ["100 €", "95 €", "90 €", "85 €"],
              ["200 €", "190 €", "180 €", "170 €"],
            ],
            alignments: ["right", "right", "right", "right"],
            highlights: [
              { cell: "A2", tone: "ref-blue", bold: true },
              { cell: "B1", tone: "ref-red", bold: true },
            ],
          },
          {
            type: "formula",
            label: "Formule unique saisie en B2, recopiée à droite et en bas",
            formula: "=$A2*(1-B$1)",
            result: "95 €, 90 €, 85 € (ligne 2) et 190 €, 180 €, 170 € (ligne 3)",
          },
        ],
      },
    ],
  },
  {
    slug: "fonctions-courantes",
    title: "Utiliser les fonctions essentielles (SOMME, MOYENNE, MIN, MAX, NB)",
    description:
      "Maîtriser la syntaxe d'une fonction Excel, utiliser le bouton Somme automatique et synthétiser un tableau avec les 5 fonctions de base.",
    category: "formules",
    level: "Débutant",
    order: 8,
    featured: true,
    intro:
      "Plutôt que d'additionner des dizaines de cellules avec `+`, Excel propose des fonctions prêtes à l'emploi. Cinq fonctions de base couvrent déjà la majorité des synthèses chiffrées.",
    sections: [
      {
        id: "syntaxe-fonction",
        title: "Syntaxe d'une fonction Excel",
        blocks: [
          {
            type: "formula",
            label: "Structure générale",
            formula: "=SOMME(B2:B7)",
            syntax: "=NOM_FONCTION(argument1; argument2)",
            explanation:
              "En français, les arguments sont séparés par un **point-virgule `;`**. Les deux-points `:` entre deux cellules (`B2:B7`) signifient « de B2 jusqu'à B7 inclus ».",
          },
          {
            type: "illustration",
            id: "auto-sum",
            alt: "Bouton Somme automatique dans l'onglet Accueil d'Excel sélectionnant automatiquement la plage B2:B4 en pointillés pour écrire =SOMME(B2:B4)",
            caption:
              "Le bouton Σ (Somme automatique) ou le raccourci Alt + = insère automatiquement la fonction SOMME sur la colonne au-dessus.",
          },
        ],
      },
      {
        id: "exemple-ventes",
        title: "Application sur un relevé de ventes mensuelles",
        blocks: [
          {
            type: "table",
            caption: "Chiffre d'affaires mensuel sur le premier semestre (plage B2:B7).",
            showGridHeaders: true,
            formulaBar: { cell: "B8", content: "=SOMME(B2:B7)" },
            activeCell: "B8",
            selectedRange: "B2:B7",
            headers: ["Mois", "Chiffre d'affaires"],
            rows: [
              ["Janvier", "4 200 €"],
              ["Février", "3 800 €"],
              ["Mars", "5 100 €"],
              ["Avril", "4 600 €"],
              ["Mai", "5 500 €"],
              ["Juin", "4 800 €"],
              ["Total semestre", "28 000 €"],
            ],
            alignments: ["left", "right"],
            highlights: [{ cell: "A8", bold: true }],
          },
          {
            type: "table",
            caption: "Synthèse des cinq fonctions essentielles sur la plage B2:B7.",
            headers: ["Fonction", "Rôle", "Formule", "Résultat"],
            rows: [
              ["SOMME", "Additionne toutes les valeurs", "=SOMME(B2:B7)", "28 000 €"],
              ["MOYENNE", "Calcule la moyenne arithmétique", "=MOYENNE(B2:B7)", "4 666,67 €"],
              ["MAX", "Renvoie la plus grande valeur", "=MAX(B2:B7)", "5 500 €"],
              ["MIN", "Renvoie la plus petite valeur", "=MIN(B2:B7)", "3 800 €"],
              ["NB", "Compte les cellules contenant un nombre", "=NB(B2:B7)", "6"],
            ],
            alignments: ["left", "left", "left", "right"],
          },
        ],
      },
      {
        id: "nb-vs-nbval",
        title: "Ne pas confondre NB et NBVAL",
        blocks: [
          {
            type: "list",
            items: [
              "**`NB(plage)`** compte uniquement les cellules contenant un **nombre** (ou une date). Sur la colonne `A2:A7` (noms des mois), `=NB(A2:A7)` renvoie `0`.",
              "**`NBVAL(plage)`** compte toutes les cellules **non vides** (texte ou nombres). Sur la colonne `A2:A7`, `=NBVAL(A2:A7)` renvoie `6`.",
            ],
          },
          {
            type: "formula",
            label: "Compter le nombre de mois renseignés en colonne A",
            formula: "=NBVAL(A2:A7)",
            result: "6",
            commonMistake:
              "Utiliser `NB` sur une colonne de noms de clients ou d'articles renvoie toujours `0` : utilisez `NBVAL` dès que la colonne contient du texte.",
          },
        ],
      },
    ],
  },
];
