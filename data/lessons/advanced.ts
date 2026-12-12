import type { Lesson } from "../types";

export const advancedLessons: Lesson[] = [
  // =========================================================================
  // CATÉGORIE : GRAPHIQUES
  // =========================================================================
  {
    slug: "choisir-et-creer-graphique",
    title: "Choisir et créer un graphique clair",
    description:
      "Sélectionner le type de graphique adapté à vos données (histogramme, courbe, barres, combiné) et épurer la mise en forme.",
    category: "graphiques",
    level: "Intermédiaire",
    order: 20,
    intro:
      "Un graphique réussi permet de lire une comparaison ou une tendance plus vite qu'en parcourant un tableau de chiffres. Tout repose sur le choix du type adapté et une présentation épurée.",
    sections: [
      {
        id: "choisir-type",
        title: "Quel type de graphique choisir",
        blocks: [
          {
            type: "table",
            caption: "Correspondance entre votre message et le graphique le plus lisible.",
            headers: ["Votre objectif", "Type recommandé", "À éviter"],
            rows: [
              [
                "Comparer quelques catégories (ex. ventes par magasin)",
                "Histogramme vertical ou barres horizontales",
                "Graphiques 3D qui faussent la lecture des hauteurs",
              ],
              [
                "Montrer une évolution dans le temps (mois, trimestres)",
                "Courbe (lignes)",
                "Secteurs (camembert)",
              ],
              [
                "Afficher un classement ou des libellés longs",
                "Barres horizontales triées du plus grand au plus petit",
                "Étiquettes inclinées ou tronquées",
              ],
              [
                "Répartition d'un total (100 %)",
                "Secteurs (4 parts max) ou barres empilées à 100 %",
                "Camembert à 10 tranches illisible",
              ],
              [
                "Croiser deux mesures numériques",
                "Nuage de points (XY)",
                "Courbe classique dont l'axe X n'est pas proportionnel",
              ],
            ],
            alignments: ["left", "left", "left"],
          },
          {
            type: "subheading",
            text: "Trois exemples concrets fondés sur des données réelles",
          },
          {
            type: "demo",
            id: "graphiques-histogramme-magasins",
          },
          {
            type: "demo",
            id: "graphiques-courbe-evolution",
          },
          {
            type: "demo",
            id: "graphiques-barres-classement",
          },
        ],
      },
      {
        id: "creer-etapes",
        title: "Créer un graphique combiné étape par étape",
        blocks: [
          {
            type: "table",
            caption:
              "Données sources en A1:C5 : sélectionnez les en-têtes et les 4 trimestres (sans inclure une ligne Total).",
            showGridHeaders: true,
            selectedRange: "A1:C5",
            headers: ["Trimestre", "Chiffre d'affaires", "Objectif"],
            rows: [
              ["T1", "18 400 €", "18 000 €"],
              ["T2", "21 200 €", "20 000 €"],
              ["T3", "19 500 €", "20 000 €"],
              ["T4", "24 800 €", "22 000 €"],
            ],
            alignments: ["left", "right", "right"],
          },
          {
            type: "steps",
            title: "Objectif : afficher le chiffre d'affaires en barres et l'objectif en courbe",
            items: [
              "Sélectionnez la plage `A1:C5`.",
              "Ouvrez l'onglet **Insertion → Graphiques recommandés → Tous les graphiques → Graphique combiné**.",
              "Attribuez **Histogramme groupé** à `Chiffre d'affaires` et **Courbe avec marqueurs** à `Objectif`, puis validez.",
              "Renommez le titre du graphique pour qu'il précise l'unité (`en €`).",
            ],
          },
          {
            type: "illustration",
            id: "chart-quarterly",
            alt: "Graphique combiné Excel montrant le chiffre d'affaires trimestriel en barres vertes et la courbe d'objectif en bleu marine avec axe vertical démarrant à 0 euro",
            caption:
              "Résultat obtenu après nettoyage : titre explicite, axe vertical à zéro, quadrillage léger et contraste clair entre les deux séries.",
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CATÉGORIE : ANALYSE DE DONNÉES ET TCD
  // =========================================================================
  {
    slug: "tableaux-croises-dynamiques",
    title: "Synthétiser des données avec un Tableau Croisé Dynamique (TCD)",
    description:
      "Préparer une base propre, disposer les champs dans les 4 zones d'un TCD, grouper les dates et actualiser les résultats.",
    category: "analyse-de-donnees",
    level: "Avancé",
    order: 21,
    featured: true,
    intro:
      "Le Tableau Croisé Dynamique (TCD) résume des centaines ou des milliers de lignes en quelques clics, sans écrire une seule formule `SOMME.SI.ENS`.",
    sections: [
      {
        id: "preparer-source",
        title: "Étape 1 : vérifier la propreté du tableau source",
        blocks: [
          {
            type: "paragraph",
            text: "Avant de lancer le TCD, vérifiez que votre base possède **une seule ligne d'en-têtes**, **aucune cellule fusionnée** et **aucune ligne de sous-total** au milieu. Convertissez-la idéalement en tableau structuré (`Ctrl + L`).",
          },
          {
            type: "table",
            caption: "Extrait d'une table de ventes propre prête pour un Tableau Croisé Dynamique.",
            showGridHeaders: true,
            headers: ["Date", "Région", "Catégorie", "Montant HT"],
            rows: [
              ["05/01/2026", "Nord", "Mobilier", "850 €"],
              ["12/01/2026", "Sud", "Informatique", "1 200 €"],
              ["18/02/2026", "Nord", "Informatique", "640 €"],
              ["24/02/2026", "Nord", "Mobilier", "450 €"],
              ["03/03/2026", "Sud", "Mobilier", "920 €"],
            ],
            alignments: ["right", "left", "left", "right"],
          },
        ],
      },
      {
        id: "creer-zones-tcd",
        title: "Étape 2 : insérer le TCD et placer les champs dans les 4 zones",
        blocks: [
          {
            type: "steps",
            title: "Objectif : croiser les ventes par Région (en lignes) et par Catégorie (en colonnes)",
            items: [
              "Cliquez dans une cellule du tableau source.",
              "Ouvrez **Insertion → Tableau croisé dynamique** et validez sur une **Nouvelle feuille de calcul**.",
              "Dans le volet de droite, faites glisser `Région` dans **Lignes**, `Catégorie` dans **Colonnes** et `Montant HT` dans **Valeurs**.",
            ],
          },
          {
            type: "illustration",
            id: "pivot-table-fields",
            alt: "Volet Champs de tableau croisé dynamique dans Excel montrant Région en Lignes, Catégorie en Colonnes et Somme de Montant HT en Valeurs",
            caption:
              "Disposition des champs dans le volet latéral d'un Tableau Croisé Dynamique.",
          },
          {
            type: "demo",
            id: "tcd-source-vers-synthese",
          },
        ],
      },
      {
        id: "actualiser-segments",
        title: "Grouper les dates, ajouter un segment et actualiser",
        blocks: [
          {
            type: "list",
            items: [
              "**Grouper par mois/année :** placez `Date` dans *Lignes*, clic droit sur une date du TCD → **Grouper** (`Mois`, `Trimestres`, `Années`).",
              "**Afficher en % du total :** clic droit sur un montant → **Afficher les valeurs → % du total général**.",
              "**Insérer un segment (filtre visuel) :** onglet **Analyse du tableau croisé dynamique → Insérer un segment**.",
            ],
          },
          {
            type: "callout",
            variant: "warning",
            title: "Pensez toujours à actualiser votre TCD (Alt + F5)",
            text: "Lorsque vous modifiez ou ajoutez des lignes dans la base source, un TCD ne se met pas à jour tout seul : faites un clic droit dessus → **Actualiser** (ou `Alt + F5`).",
          },
        ],
      },
    ],
  },
  {
    slug: "tableaux-dynamiques-filtre-unique",
    title: "Exploiter les tableaux dynamiques (FILTRE, TRIER, UNIQUE)",
    description:
      "Utiliser les fonctions matricielles modernes qui renvoient une liste complète par débordement sans recopier de formules.",
    category: "analyse-de-donnees",
    level: "Avancé",
    order: 22,
    intro:
      "Sur Excel moderne, une seule formule saisie dans une cellule peut remplir automatiquement toute une liste ou un sous-tableau : c'est le principe du **débordement** (*spill*).",
    sections: [
      {
        id: "principe-debordement",
        title: "Comprendre le débordement (et l'erreur #PROPAGATION!)",
        blocks: [
          {
            type: "paragraph",
            text: "Lorsque vous écrivez `=TRIER(UNIQUE(B2:B50))` dans une seule cellule `F2`, Excel écrit automatiquement les résultats dans `F2`, `F3`, `F4`… sans aucune recopie manuelle.",
          },
          {
            type: "callout",
            variant: "version",
            title: "Versions compatibles et #PROPAGATION!",
            text: "`UNIQUE`, `TRIER` et `FILTRE` nécessitent **Microsoft 365**, **Excel 2021/2024** ou **Excel pour le web**. Si Excel affiche `#PROPAGATION!`, une cellule déjà remplie bloque la zone d'expansion : effacez le contenu situé sous votre formule.",
          },
        ],
      },
      {
        id: "unique-et-trier",
        title: "Extraire et trier une liste sans doublons",
        blocks: [
          {
            type: "formula",
            label: "Liste unique des régions triée de A à Z",
            formula: "=TRIER(UNIQUE(B2:B50))",
            result: "Nord, Ouest, Sud (sur trois lignes successives)",
            explanation:
              "`UNIQUE` élimine les doublons et `TRIER` classe la liste par ordre croissant.",
          },
          {
            type: "demo",
            id: "dynamique-unique-trier-spill",
          },
        ],
      },
      {
        id: "fonction-filtre",
        title: "Extraire des lignes dynamiquement avec FILTRE",
        blocks: [
          {
            type: "formula",
            label: "Extraire toutes les commandes de la région Nord",
            formula: '=FILTRE(A2:D50; B2:B50="Nord"; "Aucune commande")',
            syntax: "=FILTRE(tableau; inclure; [si_vide])",
            result: "Toutes les lignes où la colonne B vaut Nord (colonnes A à D)",
          },
          {
            type: "demo",
            id: "dynamique-filtre-spill",
          },
          {
            type: "formula",
            label: "Combiner deux critères (ET avec *) et trier par la 4e colonne décroissante",
            formula: '=TRIER(FILTRE(A2:D50; (B2:B50="Nord")*(D2:D50>=300); "Aucun résultat"); 4; -1)',
            explanation:
              "Dans `FILTRE`, `*` représente un **ET** logique et `+` représente un **OU** logique. Dans `TRIER`, `-1` demande un tri décroissant.",
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CATÉGORIE : VBA ET MACROS
  // =========================================================================
  {
    slug: "decouvrir-vba",
    title: "Découvrir l'éditeur VBA et écrire sa première macro",
    description:
      "Activer l'onglet Développeur, enregistrer en .xlsm, ouvrir l'éditeur Visual Basic (Alt + F11) et exécuter sa première procédure Sub.",
    category: "vba",
    level: "Avancé",
    order: 23,
    featured: true,
    intro:
      "Le langage VBA (Visual Basic for Applications) est intégré à Microsoft Excel sur ordinateur. Il permet d'automatiser des manipulations répétitives et d'écrire des traitements sur mesure.",
    sections: [
      {
        id: "preparer-excel-vba",
        title: "Préparer Excel et ouvrir l'éditeur (Alt + F11)",
        blocks: [
          {
            type: "steps",
            title: "Objectif : préparer un classeur compatible avec les macros",
            items: [
              "**Afficher l'onglet Développeur :** clic droit sur le Ruban → **Personnaliser le ruban** → cochez **Développeur** à droite.",
              "**Enregistrer en `.xlsm` :** choisissez **Fichier → Enregistrer sous → Classeur Excel (prenant en charge les macros) (`*.xlsm`)**. Un fichier `.xlsx` supprime les macros.",
              "**Ouvrir l'éditeur VBA :** appuyez sur `Alt + F11`, puis cliquez sur **Insertion → Module**.",
            ],
          },
          {
            type: "illustration",
            id: "vba-editor",
            alt: "Fenêtre de l'éditeur VBA Excel montrant l'Explorateur de projets à gauche avec Module1 sélectionné et la zone de code Sub PreparerEnTete() à droite",
            caption:
              "L'éditeur VBA : l'Explorateur de projets à gauche liste les feuilles et les modules ; le code s'écrit dans la fenêtre principale à droite.",
          },
          {
            type: "callout",
            variant: "note",
            title: "Exécution dans Microsoft Excel sur ordinateur",
            text: "Les macros VBA s'exécutent uniquement dans l'application Microsoft Excel (Windows ou macOS) et non dans un navigateur web.",
          },
        ],
      },
      {
        id: "premiere-macro-sub",
        title: "Écrire et lancer sa première procédure Sub",
        blocks: [
          {
            type: "paragraph",
            text: "Dans `Module1`, saisissez le code ci-dessous puis appuyez sur `F5` (ou `F8` pour avancer pas à pas ligne par ligne) :",
          },
          {
            type: "code",
            language: "vba",
            label: "Module1 : préparer des en-têtes mis en forme dans Feuil1",
            code: `Option Explicit

' Prépare les titres et la mise en forme de la ligne 1
Sub PreparerEnTete()
    Dim ws As Worksheet
    Set ws = ThisWorkbook.Worksheets("Feuil1")

    ws.Range("A1").Value = "Produit"
    ws.Range("B1").Value = "Quantité"
    ws.Range("C1").Value = "Montant HT"

    ws.Range("A1:C1").Font.Bold = True
    ws.Range("A1:C1").Interior.Color = RGB(235, 244, 238)

    MsgBox "En-têtes préparés avec succès.", vbInformation, "ExcelBase"
End Sub`,
            result:
              "A1, B1 et C1 reçoivent les trois titres en gras sur fond vert pâle, puis Excel affiche la boîte de dialogue de confirmation ci-dessous.",
          },
          {
            type: "demo",
            id: "vba-resultat-preparer-entete",
          },
          {
            type: "illustration",
            id: "vba-msgbox",
            alt: "Aperçu de la boîte de dialogue VBA MsgBox affichée par Excel avec le texte En-têtes préparés avec succès et le bouton OK",
            caption: "Boîte de message affichée par l'instruction MsgBox en fin de procédure.",
          },
        ],
      },
      {
        id: "range-vs-cells",
        title: "Désigner une cellule : Range ou Cells",
        blocks: [
          {
            type: "list",
            items: [
              "**`ws.Range(\"B4\").Value`** : idéal lorsque la coordonnée est fixe.",
              "**`ws.Cells(4, 2).Value`** : indique d'abord le **numéro de ligne** (`4`) puis le **numéro de colonne** (`2` pour B) ; indispensable dans une boucle.",
            ],
          },
          {
            type: "callout",
            variant: "tip",
            title: "Évitez les .Select générés par l'enregistreur de macro",
            text: "Écrivez directement `ws.Range(\"A1\").Value = \"Produit\"` plutôt que `Range(\"A1\").Select` suivi de `Selection.Value = ...` : votre macro sera plus rapide et plus fiable.",
          },
        ],
      },
    ],
  },
  {
    slug: "variables-et-conditions",
    title: "Utiliser les variables et les conditions (Dim, If...Then...Else)",
    description:
      "Déclarer proprement ses variables avec Option Explicit, choisir le bon type de données et écrire des tests If / Select Case en VBA.",
    category: "vba",
    level: "Avancé",
    order: 24,
    intro:
      "Les variables mémorisent temporairement des valeurs pendant l'exécution d'une macro, tandis que les instructions conditionnelles choisissent l'action à effectuer selon vos critères.",
    sections: [
      {
        id: "declarer-variables",
        title: "Déclarer ses variables avec Option Explicit et Dim",
        blocks: [
          {
            type: "paragraph",
            text: "Placez toujours `Option Explicit` tout en haut de chaque module : VBA vous alerte immédiatement si vous faites une faute de frappe dans le nom d'une variable.",
          },
          {
            type: "table",
            caption: "Les principaux types de variables VBA à connaître.",
            headers: ["Type VBA", "Données stockées", "Exemple de déclaration"],
            rows: [
              ["Long", "Nombre entier (compteurs, numéros de lignes)", "Dim i As Long"],
              ["Double", "Nombre décimal (montants, taux, moyennes)", "Dim montant As Double"],
              ["String", "Texte (chaîne de caractères)", "Dim client As String"],
              ["Boolean", "Vrai ou Faux (True / False)", "Dim estPaye As Boolean"],
              ["Date", "Date ou heure", "Dim echeance As Date"],
              ["Worksheet", "Feuille de calcul (assignée avec Set)", "Dim ws As Worksheet"],
            ],
            alignments: ["left", "left", "left"],
          },
          {
            type: "callout",
            variant: "tip",
            title: "Utilisez Long plutôt qu'Integer",
            text: "Le type `Integer` s'arrête à `32 767`, alors qu'une feuille Excel dépasse le million de lignes. Déclarez toujours vos numéros de lignes `As Long`.",
          },
        ],
      },
      {
        id: "conditions-if",
        title: "Écrire une condition If...Then...ElseIf...Else",
        blocks: [
          {
            type: "code",
            language: "vba",
            label: "Qualifier une commande selon le montant en B2",
            code: `Option Explicit

Sub QualifierCommande()
    Dim ws As Worksheet
    Dim montant As Double
    Dim statut As String

    Set ws = ThisWorkbook.Worksheets("Commandes")
    montant = ws.Range("B2").Value

    If montant >= 1000 Then
        statut = "Prioritaire"
    ElseIf montant >= 300 Then
        statut = "Standard"
    Else
        statut = "Petite commande"
    End If

    ws.Range("C2").Value = statut
End Sub`,
            result:
              "Si B2 vaut 1 250, C2 reçoit « Prioritaire ». Entre 300 et 999,99, C2 reçoit « Standard ». Sous 300, C2 reçoit « Petite commande ».",
          },
          {
            type: "demo",
            id: "vba-resultat-qualifier-commande",
          },
        ],
      },
      {
        id: "select-case",
        title: "Simplifier les choix multiples avec Select Case",
        blocks: [
          {
            type: "code",
            language: "vba",
            label: "Déterminer un délai de livraison selon le pays en A2",
            code: `Dim zone As String
Dim delaiJours As Long

' UCase met en majuscules et Trim retire les espaces superflus
zone = UCase(Trim(ws.Range("A2").Value))

Select Case zone
    Case "FRANCE"
        delaiJours = 2
    Case "BELGIQUE", "SUISSE", "LUXEMBOURG"
        delaiJours = 4
    Case Else
        delaiJours = 7
End Select`,
            result:
              "delaiJours vaut 2 pour la France, 4 pour la Belgique, la Suisse ou le Luxembourg, et 7 pour tout autre pays.",
          },
        ],
      },
    ],
  },
  {
    slug: "boucles-et-procedures",
    title: "Automatiser avec les boucles et créer ses propres fonctions (For, Function)",
    description:
      "Parcourir dynamiquement un tableau jusqu'à la dernière ligne remplie et créer une fonction VBA personnalisée utilisable dans Excel.",
    category: "vba",
    level: "Avancé",
    order: 25,
    intro:
      "Les boucles permettent de répéter un traitement sur des milliers de lignes en un instant. Les fonctions personnalisées (`Function`) étendent quant à elles la bibliothèque de formules d'Excel.",
    sections: [
      {
        id: "derniere-ligne-boucle-for",
        title: "Parcourir toutes les lignes remplies avec For...Next",
        blocks: [
          {
            type: "paragraph",
            text: "Pour que votre macro s'adapte à n'importe quelle taille de tableau, détectez d'abord la dernière ligne occupée avec `End(xlUp)` :",
          },
          {
            type: "code",
            language: "vba",
            label: "Appliquer 10 % de remise sur toutes les lignes >= 500 €",
            code: `Option Explicit

Sub AppliquerRemiseTableau()
    Dim ws As Worksheet
    Dim derniereLigne As Long
    Dim i As Long
    Dim montantHT As Double

    Set ws = ThisWorkbook.Worksheets("Ventes")
    derniereLigne = ws.Cells(ws.Rows.Count, "B").End(xlUp).Row

    For i = 2 To derniereLigne
        montantHT = ws.Cells(i, "B").Value

        If montantHT >= 500 Then
            ws.Cells(i, "C").Value = Round(montantHT * 0.9, 2)
        Else
            ws.Cells(i, "C").Value = montantHT
        End If
    Next i
End Sub`,
            result:
              "Chaque ligne de 2 jusqu'à la dernière ligne non vide de la colonne B reçoit en colonne C le montant remisé de 10 % dès 500 €, ou le montant initial sinon.",
          },
          {
            type: "demo",
            id: "vba-boucle-remise-avant-apres",
          },
        ],
      },
      {
        id: "boucle-for-each",
        title: "Parcourir chaque cellule d'une plage avec For Each",
        blocks: [
          {
            type: "code",
            language: "vba",
            label: "Supprimer les espaces parasites sur A2:A50",
            code: `Sub NettoyerTextes()
    Dim cellule As Range

    For Each cellule In ThisWorkbook.Worksheets("Clients").Range("A2:A50")
        If Not IsEmpty(cellule.Value) Then
            cellule.Value = Trim(cellule.Value)
        End If
    Next cellule
End Sub`,
            result:
              "Toutes les cellules remplies de la plage A2:A50 sont nettoyées de leurs espaces de début et de fin.",
          },
        ],
      },
      {
        id: "sub-vs-function",
        title: "Différence entre Sub et Function personnalisée",
        blocks: [
          {
            type: "list",
            items: [
              "**`Sub` (procédure) :** exécute des actions (formater, copier, afficher une boîte de message) sans renvoyer de valeur.",
              "**`Function` (fonction) :** calcule et **renvoie un résultat** ; placée dans un module standard, elle s'appelle directement dans une cellule Excel.",
            ],
          },
          {
            type: "code",
            language: "vba",
            label: "Fonction personnalisée PrixTTC utilisable dans une cellule",
            code: `Option Explicit

Public Function PrixTTC(ByVal montantHT As Double, Optional ByVal tauxTVA As Double = 0.2) As Double
    PrixTTC = Round(montantHT * (1 + tauxTVA), 2)
End Function`,
            result:
              "Dans n'importe quelle cellule du classeur, tapez =PrixTTC(B2) (TVA 20 % par défaut) ou =PrixTTC(B2; 0,055) pour une TVA à 5,5 %.",
          },
          {
            type: "formula",
            label: "Appel direct dans une cellule Excel",
            formula: "=PrixTTC(B2; 0,055)",
            result: "105,50 € si B2 contient 100 €",
          },
          {
            type: "demo",
            id: "vba-fonction-prixttc",
          },
        ],
      },
    ],
  },
];
