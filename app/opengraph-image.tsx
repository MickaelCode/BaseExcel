import { siteConfig } from "@/config/site";
import { OG_CONTENT_TYPE, OG_IMAGE_SIZE, renderOgImage } from "@/lib/og-image";

export const alt = `${siteConfig.name} — Cours gratuits et illustrés sur Microsoft Excel et VBA`;
export const size = OG_IMAGE_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function OpenGraphImage() {
  return renderOgImage({
    badge: "Formation gratuite & illustrée",
    title: "Apprendre Microsoft Excel et VBA pas à pas",
    description: siteConfig.description,
    footerNote: "Débutant à Avancé · Formules, TCD, Graphiques & Macros VBA",
  });
}
