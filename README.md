# NOVA Studio — Template Next.js pour Studio Créatif & Digital

Un template web complet, moderne et personnalisable construit avec **Next.js (App Router)**, **React**, **TypeScript**, **Tailwind CSS v4** et **Framer Motion**.

Conçu pour les apprenants en développement web, freelances et agences, ce modèle met en scène une marque fictive (**NOVA Studio**) afin d'illustrer une architecture professionnelle prête à être adaptée à n'importe quel projet vitrine ou portfolio.

---

## Fonctionnalités incluses

- **Architecture multi-pages complète (App Router)** :
  - `/` : Page d'accueil complète (Hero, chiffres de démonstration, services, méthodologie, portfolio filtrable, témoignages fictifs, FAQ accordéon, appel à l'action).
  - `/studio` : Présentation du studio, principes de travail, profil du fondateur fictif et équipe noyau.
  - `/services` : Détail des prestations, grille tarifaire interactive (catégories + forfait/mensuel) et feuille de route de production filtrable par semaine.
  - `/projets` : Galerie complète des études de cas filtrables par catégorie.
  - `/contact` : Formulaire de contact fonctionnel en **mode démonstration** (validation côté client et écran de confirmation sans envoi réseau réel) + coordonnées fictives.
  - `/mentions-legales`, `/confidentialite`, `/cookies` : Pages légales modèles reliées automatiquement à la configuration de marque.
  - Page **404 personnalisée** (`app/not-found.tsx`).
- **Personnalisation centralisée** :
  - Marque, coordonnées, réseaux, navigation et SEO regroupés dans `config/site.ts`.
  - Palette visuelle centralisée dans `app/globals.css` (`@theme`) et `config/theme.ts`.
  - Contenus éditoriaux séparés par domaine dans le dossier `data/`.
- **SEO technique intégré** :
  - Métadonnées dynamiques par page (`title`, `description`, `canonical`).
  - Open Graph, Twitter Cards et données structurées JSON-LD (`Organization` et `WebSite`).
  - `app/sitemap.ts`, `app/robots.ts`, `app/manifest.ts` et icône vectorielle `app/icon.svg`.
- **Qualité visuelle & double design commutable** :
  - Sélecteur interactif intégré (barre de navigation et hero) pour basculer instantanément entre deux directions artistiques complètes avec persistance locale :
    - **Éditorial** : clair architectural (Porcelaine `#F7F8FA`, Ardoise `#0F172A`, Pétrole `#0F766E`, titres Serif, ombres papier).
    - **Nocturne** : sombre immersif (Obsidian `#070B14`, Verre fumé `#111B2E`, Émeraude-Glacier `#2DD4BF`, titres Sans géométriques, halos lumineux).
  - Images locales optimisées avec `next/image`.
  - Animations fluides et discrètes via Framer Motion.

---

## Prérequis

- **Node.js** version `20.9+` recommandée
- **npm** (inclus avec Node.js)

---

## Installation des dépendances

```bash
npm install
```

---

## Lancement en développement

```bash
npm run dev
```

Ouvrez ensuite [http://localhost:3000](http://localhost:3000) dans votre navigateur. Les modifications enregistrées dans le code rechargent automatiquement la page.

---

## Vérification et build de production

```bash
# Vérification ESLint
npm run lint

# Vérification TypeScript
npx tsc --noEmit

# Compilation du build de production
npm run build

# Démarrage du serveur de production en local
npm run start
```

---

## Structure des dossiers

```text
.
├── app/                         # Routes Next.js (App Router) et métadonnées
│   ├── contact/page.tsx         # Page Contact (formulaire en mode démo)
│   ├── projets/page.tsx         # Galerie de projets filtrable
│   ├── services/page.tsx        # Services, tarifs interactifs et feuille de route
│   ├── studio/page.tsx          # À propos du studio et équipe
│   ├── mentions-legales/        # Mentions légales modèles
│   ├── confidentialite/         # Politique de confidentialité modèle
│   ├── cookies/                 # Politique de cookies modèle
│   ├── globals.css              # Tailwind CSS v4 + variables de thème (@theme)
│   ├── icon.svg                 # Favicon vectoriel
│   ├── layout.tsx               # Layout global, polices, SEO et JSON-LD
│   ├── manifest.ts              # Manifeste Web App
│   ├── not-found.tsx            # Page 404 personnalisée
│   ├── page.tsx                 # Page d'accueil
│   ├── robots.ts                # Génération dynamique de robots.txt
│   └── sitemap.ts               # Génération dynamique de sitemap.xml
├── components/
│   ├── layout/                  # Navbar et Footer
│   ├── providers/               # DesignProvider (gestion des deux designs + persistance)
│   ├── sections/                # Sections modulaires réutilisables
│   └── ui/                      # DesignSwitcher (bouton animé Éditorial / Nocturne)
├── config/
│   ├── site.ts                  # Marque, coordonnées, navigation, SEO, mentions légales
│   └── theme.ts                 # Référence centralisée des tokens visuels
├── data/
│   ├── faq.ts                   # Questions / réponses
│   ├── home.ts                  # Hero, statistiques démo, méthode et CTA
│   ├── projects.ts              # Études de cas et catégories
│   ├── services.ts              # Prestations, offres tarifaires et feuille de route
│   ├── team.ts                  # Studio, valeurs, fondatrice et équipe
│   └── testimonials.ts          # Témoignages fictifs
├── lib/
│   └── utils.ts                 # Utilitaire `cn` (clsx + tailwind-merge)
├── public/
│   └── images/                  # Visuels locaux optimisés (aucun lien externe fragile)
└── .env.example                 # Modèle de variables d'environnement
```

---

## Personnalisation de la marque

1. Ouvrez `config/site.ts`.
2. Modifiez les propriétés de `siteConfig.brand` (`primary`, `secondary`, `tagline`, `shortDescription`, `location`), `siteConfig.contact`, `siteConfig.socials` et `siteConfig.legal`.
3. La modification du nom de marque se répercute automatiquement sur :
   - la barre de navigation et le pied de page,
   - le `<title>` et le modèle de titre des pages,
   - les métadonnées Open Graph, Twitter Cards et JSON-LD,
   - le manifeste et les pages légales.
4. Pour adapter les couleurs, modifiez les variables `--color-brand-*` dans `app/globals.css` (bloc `@theme`) et synchronisez `config/theme.ts`.

---

## Remplacement des images

Tous les visuels du template sont stockés localement dans `public/images/` :

- `hero-studio.jpg` : fond du hero sur la page d'accueil (format paysage 16:9).
- `service-branding.jpg`, `service-web.jpg`, `service-direction.jpg` : cartes de services (4:3).
- `project-kinetik.jpg`, `project-atelier-solaire.jpg`, `project-aether.jpg`, `project-nordic-lab.jpg` : visuels de la galerie de projets (16:9 / 16:10).
- `studio-space.jpg` : photographie d'ambiance de la page Studio (16:9).
- `founder-silhouette.svg` : portrait en ombre et contour lumineux du fondateur sur la page Studio (3:4, remplaçable par votre propre photo dans `data/team.ts`).
- `brand/nova-mark.svg` et `app/icon.svg` : icône de marque.

Pour remplacer un visuel, déposez votre fichier dans `public/images/` et mettez à jour son chemin ainsi que son attribut `alt` dans le fichier correspondant du dossier `data/`.

---

## Modification des textes et des projets

Chaque bloc éditorial est isolé dans son propre fichier TypeScript dans `data/` :

- `data/home.ts` : textes du hero, statistiques de démonstration, étapes de méthode, bandeau CTA.
- `data/services.ts` : prestations, grille tarifaire interactive et feuille de route.
- `data/projects.ts` : projets, catégories de filtre, livrables et résultats.
- `data/team.ts` : histoire du studio, valeurs et membres de l'équipe.
- `data/testimonials.ts` : témoignages clients.
- `data/faq.ts` : questions fréquentes.

---

## Configuration des variables d'environnement

Copiez le fichier `.env.example` en `.env.local` pour renseigner votre domaine public :

```bash
cp .env.example .env.local
```

Variable utilisée :

| Variable               | Description                                                          | Valeur par défaut             |
| ---------------------- | -------------------------------------------------------------------- | ----------------------------- |
| `NEXT_PUBLIC_SITE_URL` | URL canonique du site (SEO, Open Graph, `sitemap.xml`, `robots.txt`) | `https://nova-studio.example` |

> Ne committez jamais de fichier `.env.local` contenant de vraies clés API ou secrets.

---

## Procédure de déploiement générique

Ce template peut être déployé sur tout hébergeur compatible Next.js (Vercel, Netlify, Cloudflare, Railway, VPS Docker/Node.js) :

1. Vérifiez que `npm run build` passe sans erreur en local.
2. Définissez la variable d'environnement `NEXT_PUBLIC_SITE_URL` avec votre nom de domaine final (ex. `https://votre-domaine.fr`).
3. Configurez la commande de build `npm run build` et lancez le déploiement depuis votre plateforme choisie.

### Étapes à compléter avant une mise en production réelle

Ce projet est livré comme **template de démonstration autonome**. Avant de le publier pour une activité réelle, pensez à :

- Remplacer les coordonnées fictives, mentions légales, statistiques, témoignages et projets par vos données réelles.
- Brancher le formulaire de contact (`components/sections/ContactSection.tsx`) à un backend ou service d'envoi d'e-mails (ex. Route Handler Next.js + Resend, Brevo, Postmark ou Formspree) avec protection anti-spam.
- Configurer votre nom de domaine réel dans `NEXT_PUBLIC_SITE_URL`.
- Remplacer les visuels de démonstration par vos propres photographies ou maquettes.
