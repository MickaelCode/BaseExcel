import { siteConfig } from "@/config/site";
import { getExcelDemo } from "@/data/excel-demos";
import type { ContentBlock } from "@/data/types";
import {
  allCategories,
  getCategoryHref,
  getLessonHref,
  getLessonsByCategory,
} from "@/lib/curriculum";
import { getAbsoluteUrl } from "@/lib/seo";

export const dynamic = "force-static";

function renderBlockMarkdown(block: ContentBlock): string {
  switch (block.type) {
    case "paragraph":
      return block.text;
    case "subheading":
      return `#### ${block.text}`;
    case "list":
      return block.items
        .map((item, idx) => (block.ordered ? `${idx + 1}. ${item}` : `- ${item}`))
        .join("\n");
    case "steps": {
      const heading = block.title ? `**${block.title}**\n` : "";
      const items = block.items
        .map((step, idx) => `${idx + 1}. ${step}`)
        .join("\n");
      return `${heading}${items}`;
    }
    case "table": {
      const caption = block.caption ? `*${block.caption}*\n\n` : "";
      const headerRow = `| ${block.headers.join(" | ")} |`;
      const sepRow = `| ${block.headers.map(() => "---").join(" | ")} |`;
      const bodyRows = block.rows
        .map((row) => `| ${row.join(" | ")} |`)
        .join("\n");
      return `${caption}${headerRow}\n${sepRow}\n${bodyRows}`;
    }
    case "illustration":
      return `![${block.alt}](${getAbsoluteUrl(`/images/illustrations/${block.id}.png`)})\n*${block.caption}*`;
    case "demo": {
      const demo = getExcelDemo(block.id);
      if (demo.kind === "sheet") {
        const headerRow = `| ${demo.sheet.headers.join(" | ")} |`;
        const sepRow = `| ${demo.sheet.headers.map(() => "---").join(" | ")} |`;
        const bodyRows = demo.sheet.rows
          .map((row) => `| ${row.join(" | ")} |`)
          .join("\n");
        const formulaLine = demo.sheet.formulaBar
          ? `Formule (${demo.sheet.formulaBar.cell}) : \`${demo.sheet.formulaBar.content}\`\n\n`
          : "";
        return `*${demo.caption}*\n\n${formulaLine}${headerRow}\n${sepRow}\n${bodyRows}`;
      }
      if (demo.kind === "compare") {
        const fmt = (label: string, headers: string[], rows: string[][]) =>
          `**${label}**\n| ${headers.join(" | ")} |\n| ${headers
            .map(() => "---")
            .join(" | ")} |\n${rows.map((r) => `| ${r.join(" | ")} |`).join("\n")}`;
        return `*${demo.caption}*\n\n${fmt(
          demo.leftLabel,
          demo.leftSheet.headers,
          demo.leftSheet.rows
        )}\n\n${fmt(
          demo.rightLabel,
          demo.rightSheet.headers,
          demo.rightSheet.rows
        )}`;
      }
      const chartRows = demo.points
        .map((p) => `- ${p.label} : ${p.displayValue}`)
        .join("\n");
      return `**${demo.title}**\n*${demo.caption}*\n\n${chartRows}`;
    }
    case "formula": {
      const parts = [
        block.label ? `**${block.label}**` : null,
        `\`${block.formula}\``,
        block.syntax ? `Syntaxe : \`${block.syntax}\`` : null,
        block.result ? `Résultat attendu : ${block.result}` : null,
        block.explanation ? block.explanation : null,
        block.commonMistake ? `Erreur fréquente : ${block.commonMistake}` : null,
      ].filter(Boolean);
      return parts.join("\n");
    }
    case "code": {
      const lang = block.language ?? "text";
      const label = block.label ? `**${block.label}**\n` : "";
      const result = block.result ? `\nRésultat attendu : ${block.result}` : "";
      return `${label}\`\`\`${lang}\n${block.code}\n\`\`\`${result}`;
    }
    case "callout":
      return `> **${block.title}** : ${block.text}`;
  }
}

export function GET(): Response {
  const sections: string[] = [
    `# ${siteConfig.name} — Contenu complet des cours Excel et VBA`,
    "",
    `> ${siteConfig.description}`,
    "",
    `- Source canonique : ${siteConfig.url}`,
    `- Index court : ${getAbsoluteUrl("/llms.txt")}`,
    "",
  ];

  for (const category of allCategories) {
    const lessons = getLessonsByCategory(category.slug);
    sections.push(
      `---`,
      "",
      `## Chapitre ${category.order} : ${category.title}`,
      "",
      `- URL : ${getAbsoluteUrl(getCategoryHref(category))}`,
      `- Niveau : ${category.level}`,
      `- Présentation : ${category.intro}`,
      ""
    );

    for (const lesson of lessons) {
      sections.push(
        `### ${lesson.title}`,
        "",
        `- URL canonique : ${getAbsoluteUrl(getLessonHref(lesson))}`,
        `- Niveau : ${lesson.level}`,
        `- Résumé : ${lesson.description}`,
        "",
        lesson.intro,
        ""
      );

      for (const sec of lesson.sections) {
        sections.push(`#### ${sec.title}`, "");
        for (const block of sec.blocks) {
          sections.push(renderBlockMarkdown(block), "");
        }
      }
    }
  }

  return new Response(sections.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
    },
  });
}
