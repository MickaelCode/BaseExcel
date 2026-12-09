import type { IllustrationId, Lesson } from "@/data/types";

export interface IllustrationMeta {
  /** Largeur intrinsèque du fichier PNG (2x Retina) */
  width: number;
  /** Hauteur intrinsèque du fichier PNG (2x Retina) */
  height: number;
  /** Largeur d'affichage maximale recommandée en pixels CSS */
  displayWidth: number;
}

export const illustrationMetadata: Record<IllustrationId, IllustrationMeta> = {
  "excel-interface": { width: 1480, height: 688, displayWidth: 740 },
  "ribbon-borders": { width: 1160, height: 736, displayWidth: 580 },
  "ribbon-number-format": { width: 1160, height: 540, displayWidth: 580 },
  "fill-handle": { width: 1264, height: 406, displayWidth: 632 },
  "formula-bar-calc": { width: 1040, height: 320, displayWidth: 520 },
  "auto-sum": { width: 1080, height: 556, displayWidth: 540 },
  "fonction-si-example": { width: 1040, height: 364, displayWidth: 520 },
  "recherchev-example": { width: 1280, height: 364, displayWidth: 640 },
  "data-validation-dialog": { width: 1200, height: 586, displayWidth: 600 },
  "conditional-formatting-rule": { width: 1240, height: 670, displayWidth: 620 },
  "chart-quarterly": { width: 1240, height: 608, displayWidth: 620 },
  "pivot-table-fields": { width: 1388, height: 758, displayWidth: 694 },
  "vba-editor": { width: 1300, height: 576, displayWidth: 650 },
  "vba-msgbox": { width: 664, height: 310, displayWidth: 332 },
};

export function getIllustrationSrc(id: IllustrationId): string {
  return `/images/illustrations/${id}.png`;
}

export interface LessonIllustration {
  id: IllustrationId;
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export function getLessonIllustrations(lesson: Lesson): LessonIllustration[] {
  const results: LessonIllustration[] = [];
  for (const section of lesson.sections) {
    for (const block of section.blocks) {
      if (block.type === "illustration") {
        const meta = illustrationMetadata[block.id];
        results.push({
          id: block.id,
          src: getIllustrationSrc(block.id),
          alt: block.alt,
          caption: block.caption,
          width: meta.width,
          height: meta.height,
        });
      }
    }
  }
  return results;
}
