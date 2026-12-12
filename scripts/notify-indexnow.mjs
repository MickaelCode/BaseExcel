#!/usr/bin/env node
/**
 * Notifie IndexNow (Bing et moteurs compatibles) pour des URL canoniques
 * publiées, modifiées ou supprimées sur https://excelbase.fr.
 *
 * Exemples d'utilisation (depuis CI ou en local après un déploiement) :
 *   node scripts/notify-indexnow.mjs --all --dry-run
 *   INDEXNOW_WEBHOOK_SECRET=... node scripts/notify-indexnow.mjs --all
 *   INDEXNOW_WEBHOOK_SECRET=... node scripts/notify-indexnow.mjs --event delete --urls https://excelbase.fr/ancienne-page
 */

const args = process.argv.slice(2);
const isDryRun = args.includes("--dry-run");
const sendAll = args.includes("--all");

const eventIndex = args.indexOf("--event");
const eventType =
  eventIndex >= 0 && args[eventIndex + 1]
    ? args[eventIndex + 1]
    : "publish_or_update";

const urlsIndex = args.indexOf("--urls");
const explicitUrls =
  urlsIndex >= 0
    ? args.slice(urlsIndex + 1).filter((arg) => !arg.startsWith("--"))
    : [];

const siteOrigin = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://excelbase.fr"
).replace(/\/+$/, "");

if (!sendAll && explicitUrls.length === 0) {
  console.error(
    "Usage: node scripts/notify-indexnow.mjs (--all | --urls <url1> [url2...]) [--event publish|update|delete] [--dry-run]"
  );
  process.exit(1);
}

const payload = sendAll
  ? { all: true, event: eventType }
  : { urls: explicitUrls, event: eventType };

if (isDryRun) {
  console.log("[DRY RUN] Endpoint :", `${siteOrigin}/api/indexnow`);
  console.log("[DRY RUN] Payload  :", JSON.stringify(payload, null, 2));
  process.exit(0);
}

const secret = process.env.INDEXNOW_WEBHOOK_SECRET?.trim();
if (!secret) {
  console.error(
    "Erreur : définissez la variable d'environnement INDEXNOW_WEBHOOK_SECRET."
  );
  process.exit(1);
}

const response = await fetch(`${siteOrigin}/api/indexnow`, {
  method: "POST",
  headers: {
    "Content-Type": "application/json; charset=utf-8",
    Authorization: `Bearer ${secret}`,
  },
  body: JSON.stringify(payload),
});

const data = await response.json().catch(() => ({}));
console.log(`HTTP ${response.status}`, JSON.stringify(data, null, 2));

if (!response.ok) {
  process.exit(1);
}
