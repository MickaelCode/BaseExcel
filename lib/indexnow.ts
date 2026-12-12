import { siteConfig } from "@/config/site";
import {
  allCategories,
  allLessons,
  getCategoryHref,
  getLessonHref,
} from "@/lib/curriculum";
import { getAbsoluteUrl } from "@/lib/seo";

const INDEXNOW_ENDPOINT = "https://api.indexnow.org/indexnow";
const INDEXNOW_KEY_PATTERN = /^[a-zA-Z0-9-]{8,128}$/;

export function getIndexNowKey(): string | null {
  const key = process.env.INDEXNOW_KEY?.trim();
  if (!key || !INDEXNOW_KEY_PATTERN.test(key)) {
    return null;
  }
  return key;
}

export function getIndexNowKeyLocation(): string {
  return getAbsoluteUrl("/indexnow-key.txt");
}

export function getAllCanonicalSiteUrls(): string[] {
  const urls = new Set<string>([
    siteConfig.url,
    getAbsoluteUrl("/cours-excel"),
    ...allCategories.map((c) => getAbsoluteUrl(getCategoryHref(c))),
    ...allLessons.map((l) => getAbsoluteUrl(getLessonHref(l))),
  ]);
  return Array.from(urls);
}

/**
 * Filtre et normalise une liste d'URL :
 * - HTTPS uniquement sur le domaine canonique officiel (siteConfig.host)
 * - Exclusion des routes techniques (/api/, /_next/) et des paramètres de suivi
 * - Déduplication et suppression des slashs finaux superflus
 */
export function filterCanonicalUrls(rawUrls: string[]): string[] {
  const valid = new Set<string>();

  for (const raw of rawUrls) {
    try {
      const parsed = new URL(raw.trim());
      if (parsed.protocol !== "https:") continue;
      if (parsed.host !== siteConfig.host) continue;
      if (
        parsed.pathname.startsWith("/api/") ||
        parsed.pathname.startsWith("/_next/")
      ) {
        continue;
      }

      const normalizedPath =
        parsed.pathname === "/" ? "" : parsed.pathname.replace(/\/+$/, "");
      valid.add(`${parsed.origin}${normalizedPath}`);
    } catch {
      // Ignore les URL malformées
    }
  }

  return Array.from(valid);
}

export interface IndexNowResult {
  ok: boolean;
  status: number;
  submittedCount: number;
  endpoint: string;
  message: string;
}

export async function submitUrlsToIndexNow(
  urls: string[],
  options?: { maxRetries?: number }
): Promise<IndexNowResult> {
  const key = getIndexNowKey();
  if (!key) {
    return {
      ok: false,
      status: 503,
      submittedCount: 0,
      endpoint: INDEXNOW_ENDPOINT,
      message:
        "Variable d'environnement INDEXNOW_KEY absente ou invalide (8 à 128 caractères alphanumériques ou tirets).",
    };
  }

  const canonicalUrls = filterCanonicalUrls(urls).slice(0, 10000);
  if (canonicalUrls.length === 0) {
    return {
      ok: false,
      status: 400,
      submittedCount: 0,
      endpoint: INDEXNOW_ENDPOINT,
      message: `Aucune URL canonique valide pour l'hôte ${siteConfig.host}.`,
    };
  }

  const payload = {
    host: siteConfig.host,
    key,
    keyLocation: getIndexNowKeyLocation(),
    urlList: canonicalUrls,
  };

  const maxRetries = options?.maxRetries ?? 2;
  let lastStatus = 500;
  let lastError = "Erreur inconnue";

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      const response = await fetch(INDEXNOW_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json; charset=utf-8",
        },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(10000),
      });

      lastStatus = response.status;

      if (response.status === 200 || response.status === 202) {
        return {
          ok: true,
          status: response.status,
          submittedCount: canonicalUrls.length,
          endpoint: INDEXNOW_ENDPOINT,
          message:
            response.status === 200
              ? "URLs soumises et clé vérifiée par IndexNow."
              : "URLs acceptées par IndexNow (validation de la clé en cours).",
        };
      }

      // Ne pas réessayer sur une erreur client définitive (400, 403, 422)
      if (
        response.status === 400 ||
        response.status === 403 ||
        response.status === 422
      ) {
        return {
          ok: false,
          status: response.status,
          submittedCount: 0,
          endpoint: INDEXNOW_ENDPOINT,
          message: `Rejet IndexNow (HTTP ${response.status}) : vérifiez la clé sur ${payload.keyLocation} et le format des URL.`,
        };
      }

      lastError = `HTTP ${response.status}`;
    } catch (error) {
      lastError =
        error instanceof Error ? error.message : "Erreur réseau IndexNow";
    }

    if (attempt < maxRetries) {
      await new Promise((resolve) => setTimeout(resolve, 1000 * (attempt + 1)));
    }
  }

  return {
    ok: false,
    status: lastStatus,
    submittedCount: 0,
    endpoint: INDEXNOW_ENDPOINT,
    message: `Échec de soumission IndexNow après ${maxRetries + 1} tentatives (${lastError}).`,
  };
}
