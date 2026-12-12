#!/usr/bin/env node
/**
 * Suite de tests techniques SEO, GEO, Redirections 301, Sitemap, Robots,
 * Métadonnées, JSON-LD, Liens internes et IndexNow contre un serveur Next.js local.
 *
 * Usage : node scripts/verify-seo.mjs [http://127.0.0.1:3099]
 */

import http from "node:http";

const BASE = (process.argv[2] || "http://127.0.0.1:3099").replace(/\/+$/, "");
const CANONICAL_ORIGIN = "https://excelbase.fr";

const errors = [];
const checks = [];

function pass(label) {
  checks.push(`OK   ${label}`);
}

function fail(label) {
  errors.push(`FAIL ${label}`);
}

function rawRequest(path, hostHeader) {
  return new Promise((resolve, reject) => {
    const parsed = new URL(BASE);
    const req = http.request(
      {
        hostname: parsed.hostname,
        port: parsed.port,
        path,
        method: "GET",
        headers: hostHeader ? { Host: hostHeader } : {},
      },
      (res) => {
        let body = "";
        res.setEncoding("utf8");
        res.on("data", (chunk) => (body += chunk));
        res.on("end", () =>
          resolve({
            status: res.statusCode ?? 0,
            headers: res.headers,
            body,
          })
        );
      }
    );
    req.on("error", reject);
    req.end();
  });
}

// 1. Redirections 301 (domaine Vercel & www -> https://excelbase.fr) + absence de boucle
const vercelRedir = await rawRequest(
  "/cours-excel/fonctions-recherche/recherchex?utm_source=test",
  "baseexcel.vercel.app"
);
if (
  vercelRedir.status === 301 &&
  vercelRedir.headers.location ===
    `${CANONICAL_ORIGIN}/cours-excel/fonctions-recherche/recherchex?utm_source=test`
) {
  pass("301 baseexcel.vercel.app -> excelbase.fr (chemin + query conservés)");
} else {
  fail(
    `301 baseexcel.vercel.app attendu, reçu ${vercelRedir.status} -> ${vercelRedir.headers.location}`
  );
}

const wwwRedir = await rawRequest("/vba", "www.excelbase.fr");
if (
  wwwRedir.status === 301 &&
  wwwRedir.headers.location === `${CANONICAL_ORIGIN}/vba`
) {
  pass("301 www.excelbase.fr/vba -> https://excelbase.fr/vba");
} else {
  fail(
    `301 www.excelbase.fr attendu, reçu ${wwwRedir.status} -> ${wwwRedir.headers.location}`
  );
}

const canonicalHome = await rawRequest("/", "excelbase.fr");
if (canonicalHome.status === 200) {
  pass("200 OK sur excelbase.fr/ (aucune boucle de redirection)");
} else {
  fail(`Boucle ou erreur sur excelbase.fr/ : HTTP ${canonicalHome.status}`);
}

// 2. robots.txt
const robotsRes = await rawRequest("/robots.txt");
if (robotsRes.status === 200) {
  const txt = robotsRes.body;
  const requiredTokens = [
    "OAI-SearchBot",
    "Claude-SearchBot",
    "PerplexityBot",
    "Googlebot",
    "Bingbot",
    "User-Agent: GPTBot",
    "User-Agent: ClaudeBot",
    `Sitemap: ${CANONICAL_ORIGIN}/sitemap.xml`,
  ];
  const missing = requiredTokens.filter((t) => !txt.includes(t));
  if (missing.length === 0 && !txt.includes("Disallow: /_next/")) {
    pass("robots.txt valide (moteurs + recherche IA vs entraînement séparés)");
  } else {
    fail(`robots.txt incomplet : manquants=${missing.join(", ")}`);
  }
} else {
  fail(`robots.txt HTTP ${robotsRes.status}`);
}

// 3. sitemap.xml
const sitemapRes = await rawRequest("/sitemap.xml");
let sitemapUrls = [];
if (sitemapRes.status === 200 && sitemapRes.body.includes("<urlset")) {
  sitemapUrls = [
    ...sitemapRes.body.matchAll(/<loc>(https:\/\/[^<]+)<\/loc>/g),
  ].map((m) => m[1]);

  const nonCanonical = sitemapUrls.filter(
    (u) => !u.startsWith(CANONICAL_ORIGIN)
  );
  const hasFakeMeta =
    sitemapRes.body.includes("<lastmod>") ||
    sitemapRes.body.includes("<changefreq>") ||
    sitemapRes.body.includes("<priority>");

  if (sitemapUrls.length >= 30 && nonCanonical.length === 0 && !hasFakeMeta) {
    pass(
      `sitemap.xml valide (${sitemapUrls.length} URLs canoniques HTTPS, sans lastmod/changefreq/priority fictifs)`
    );
  } else {
    fail(
      `sitemap.xml problème : count=${sitemapUrls.length}, nonCanonical=${nonCanonical.length}, hasFakeMeta=${hasFakeMeta}`
    );
  }
} else {
  fail(`sitemap.xml HTTP ${sitemapRes.status}`);
}

// 4. Vérification complète de toutes les pages du sitemap
const titles = new Map();
const descriptions = new Map();
const internalPaths = new Set();
const ogImagePaths = new Set();
const validRoutes = new Set(
  sitemapUrls.map((u) => new URL(u).pathname || "/")
);

for (const fullUrl of sitemapUrls) {
  const path = new URL(fullUrl).pathname || "/";
  const res = await rawRequest(path);

  if (res.status !== 200) {
    fail(`${path} HTTP ${res.status}`);
    continue;
  }

  const html = res.body;

  // Title unique
  const titleMatch = /<title>([^<]+)<\/title>/.exec(html);
  const title = titleMatch?.[1]?.trim() ?? "";
  if (!title || title.includes("undefined")) {
    fail(`${path} title manquant ou invalide: "${title}"`);
  } else if (titles.has(title)) {
    fail(`Title dupliqué "${title}" : ${path} vs ${titles.get(title)}`);
  } else {
    titles.set(title, path);
  }

  // Meta description unique
  const descMatch = /<meta name="description" content="([^"]*)"/.exec(html);
  const desc = descMatch?.[1]?.trim() ?? "";
  if (!desc || desc.includes("undefined")) {
    fail(`${path} meta description manquante`);
  } else if (descriptions.has(desc)) {
    fail(`Description dupliquée : ${path} vs ${descriptions.get(desc)}`);
  } else {
    descriptions.set(desc, path);
  }

  // Absence de meta keywords
  if (/<meta name="keywords"/i.test(html)) {
    fail(`${path} contient encore <meta name="keywords">`);
  }

  // Canonical exact
  const canMatch = /<link rel="canonical" href="([^"]+)"/.exec(html);
  const expectedCanonical =
    path === "/" ? CANONICAL_ORIGIN : `${CANONICAL_ORIGIN}${path}`;
  if (canMatch?.[1] !== expectedCanonical) {
    fail(
      `${path} canonical incorrect : attendu "${expectedCanonical}", reçu "${canMatch?.[1]}"`
    );
  }

  // Open Graph & Twitter complets
  const ogImages = [
    ...html.matchAll(/<meta property="og:image" content="([^"]+)"/g),
  ].map((m) => m[1]);
  const ogImageAlt = /<meta property="og:image:alt" content="([^"]+)"/.exec(
    html
  )?.[1];
  const twCard = /<meta name="twitter:card" content="([^"]+)"/.exec(html)?.[1];
  const twImage = /<meta name="twitter:image" content="([^"]+)"/.exec(
    html
  )?.[1];
  const twAlt = /<meta name="twitter:image:alt" content="([^"]+)"/.exec(
    html
  )?.[1];

  if (ogImages.length !== 1 || !ogImages[0].startsWith(CANONICAL_ORIGIN)) {
    fail(`${path} og:image invalide ou dupliqué (${ogImages.join(", ")})`);
  } else {
    ogImagePaths.add(new URL(ogImages[0]).pathname);
  }
  if (!ogImageAlt) fail(`${path} og:image:alt manquant`);
  if (twCard !== "summary_large_image") fail(`${path} twitter:card manquant`);
  if (!twImage || !twImage.startsWith(CANONICAL_ORIGIN)) {
    fail(`${path} twitter:image invalide`);
  }
  if (!twAlt) fail(`${path} twitter:image:alt manquant`);

  // Un seul H1
  const h1Count = (html.match(/<h1[\s>]/g) ?? []).length;
  if (h1Count !== 1) {
    fail(`${path} possède ${h1Count} balise(s) H1 (attendu 1)`);
  }

  // Pas de noindex accidentel
  if (/<meta name="robots" content="[^"]*noindex/i.test(html)) {
    fail(`${path} est accidentellement en noindex`);
  }

  // JSON-LD valides et sans dates/durées fictives
  const ldMatches = [
    ...html.matchAll(
      /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g
    ),
  ];
  if (ldMatches.length === 0) {
    fail(`${path} ne contient aucun JSON-LD`);
  }
  for (const m of ldMatches) {
    try {
      const raw = m[1].replace(/\\u003c/g, "<");
      JSON.parse(raw);
      if (
        raw.includes('"datePublished"') ||
        raw.includes('"dateModified"') ||
        raw.includes('"timeRequired"')
      ) {
        fail(`${path} JSON-LD contient encore une date ou durée fictive`);
      }
    } catch (e) {
      fail(`${path} JSON-LD invalide : ${e.message}`);
    }
  }

  // Liens internes
  for (const linkMatch of html.matchAll(/<a[^>]+href="(\/[^"#?]*)/g)) {
    const href = linkMatch[1];
    if (href && !href.startsWith("/_next") && !href.startsWith("/images")) {
      internalPaths.add(href);
    }
  }

  // Balises img avec alt défini
  for (const imgTag of html.matchAll(/<img\b[^>]*>/g)) {
    if (!/\balt="/.test(imgTag[0])) {
      fail(`${path} contient une balise <img> sans attribut alt`);
    }
  }
}

pass(
  `Audit HTML complet sur ${sitemapUrls.length} pages : ${titles.size} titles uniques, ${descriptions.size} descriptions uniques`
);

// 5. Aucun lien interne cassé
let brokenLinks = 0;
for (const linkPath of internalPaths) {
  if (!validRoutes.has(linkPath)) {
    const r = await rawRequest(linkPath);
    if (r.status !== 200) {
      fail(`Lien interne cassé : ${linkPath} (HTTP ${r.status})`);
      brokenLinks++;
    }
  }
}
if (brokenLinks === 0) {
  pass(`0 lien interne cassé (${internalPaths.size} destinations vérifiées)`);
}

// 6. Vérification d'un échantillon d'images OG générées
let ogFailed = 0;
for (const ogPath of [...ogImagePaths].slice(0, 8)) {
  const r = await rawRequest(ogPath);
  if (
    r.status !== 200 ||
    !(r.headers["content-type"] ?? "").includes("image/png")
  ) {
    fail(`Image OG inaccessible : ${ogPath} (HTTP ${r.status})`);
    ogFailed++;
  }
}
if (ogFailed === 0) {
  pass(`Images Open Graph accessibles en image/png (échantillon vérifié)`);
}

// 7. Page 404 en noindex + protection API IndexNow
const notFoundRes = await rawRequest("/route-inexistante-seo-check");
if (
  notFoundRes.status === 404 &&
  /noindex/i.test(notFoundRes.body)
) {
  pass("Page 404 retourne HTTP 404 avec directive noindex");
} else {
  fail(
    `Page 404 attendue en 404 + noindex, reçu HTTP ${notFoundRes.status}`
  );
}

const indexNowKeyRes = await rawRequest("/indexnow-key.txt");
if (indexNowKeyRes.status === 404 || indexNowKeyRes.status === 200) {
  pass(`/indexnow-key.txt répond proprement (HTTP ${indexNowKeyRes.status})`);
} else {
  fail(`/indexnow-key.txt statut inattendu : ${indexNowKeyRes.status}`);
}

const indexNowPost = await fetch(`${BASE}/api/indexnow`, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ all: true }),
});
if (indexNowPost.status === 401) {
  pass("POST /api/indexnow protégé (401 sans Bearer secret)");
} else {
  fail(`POST /api/indexnow non protégé : HTTP ${indexNowPost.status}`);
}

console.log("\n=== RÉSULTATS VERIFY-SEO ===");
for (const c of checks) console.log(c);
if (errors.length > 0) {
  console.error("\n=== ERREURS DÉTECTÉES ===");
  for (const e of errors) console.error(e);
  process.exit(1);
}
console.log(`\nToutes les vérifications ont réussi (${checks.length} checks).`);
