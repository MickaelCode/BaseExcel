import { Fragment } from "react";
import type { ContentBlock, SheetCellStyle } from "@/data/types";
import RichText from "./RichText";
import { cn } from "@/lib/utils";

function getColumnLetter(index: number): string {
  return String.fromCharCode(65 + index);
}

function parseCellRef(ref: string): { col: number; row: number } | null {
  const match = /^([A-Z]+)(\d+)$/.exec(ref.trim().toUpperCase());
  if (!match) return null;
  let col = 0;
  for (let i = 0; i < match[1].length; i++) {
    col = col * 26 + (match[1].charCodeAt(i) - 64);
  }
  return { col: col - 1, row: Number(match[2]) };
}

function isInRange(
  colIdx: number,
  rowNum: number,
  range?: string
): { inside: boolean; top: boolean; bottom: boolean; left: boolean; right: boolean } {
  const empty = { inside: false, top: false, bottom: false, left: false, right: false };
  if (!range) return empty;
  const parts = range.split(":");
  const start = parseCellRef(parts[0]);
  const end = parseCellRef(parts[1] ?? parts[0]);
  if (!start || !end) return empty;

  const minC = Math.min(start.col, end.col);
  const maxC = Math.max(start.col, end.col);
  const minR = Math.min(start.row, end.row);
  const maxR = Math.max(start.row, end.row);

  const inside = colIdx >= minC && colIdx <= maxC && rowNum >= minR && rowNum <= maxR;
  if (!inside) return empty;

  return {
    inside: true,
    top: rowNum === minR,
    bottom: rowNum === maxR,
    left: colIdx === minC,
    right: colIdx === maxC,
  };
}

function getAlignmentClass(align?: "left" | "right" | "center"): string {
  if (align === "right") return "text-right";
  if (align === "center") return "text-center";
  return "text-left";
}

function isFormulaCell(value: string): boolean {
  return value.startsWith("=");
}

function getCellToneClasses(style?: SheetCellStyle): string {
  if (!style) return "";
  switch (style.tone) {
    case "formula":
      return "bg-excel-green-soft text-excel-green-dark font-mono font-medium";
    case "result":
      return "bg-[#F4FAF6] text-excel-green-dark font-semibold";
    case "ref-blue":
      return "bg-[#EBF3FC] text-[#1D5FA7] ring-1 ring-inset ring-[#1D5FA7]";
    case "ref-red":
      return "bg-[#FCEEEB] text-[#B4342D] ring-1 ring-inset ring-[#B4342D]";
    case "header":
      return "bg-[#EEF3EF] font-semibold text-excel-text";
    case "alert":
      return "bg-[#FCE8E6] text-[#8C2620] font-medium";
    case "muted":
      return "text-excel-text-secondary";
    default:
      return "";
  }
}

const VBA_KEYWORDS = new Set([
  "Option",
  "Explicit",
  "Sub",
  "End",
  "Function",
  "Public",
  "Private",
  "Dim",
  "As",
  "Set",
  "If",
  "Then",
  "ElseIf",
  "Else",
  "Select",
  "Case",
  "For",
  "To",
  "Next",
  "Each",
  "In",
  "Do",
  "While",
  "Loop",
  "Not",
  "And",
  "Or",
  "ByVal",
  "ByRef",
  "Optional",
  "Long",
  "Integer",
  "Double",
  "String",
  "Boolean",
  "Date",
  "Variant",
  "Worksheet",
  "Workbook",
  "Range",
  "True",
  "False",
]);

function renderVbaLine(line: string) {
  const commentIndex = (() => {
    let inString = false;
    for (let i = 0; i < line.length; i++) {
      if (line[i] === '"') inString = !inString;
      if (!inString && line[i] === "'") return i;
    }
    return -1;
  })();

  const codePart = commentIndex >= 0 ? line.slice(0, commentIndex) : line;
  const commentPart = commentIndex >= 0 ? line.slice(commentIndex) : "";

  const tokens = codePart.split(/("[^"]*"|\b[A-Za-z_][A-Za-z0-9_]*\b)/g);

  return (
    <>
      {tokens.map((token, idx) => {
        if (!token) return null;
        if (token.startsWith('"') && token.endsWith('"')) {
          return (
            <span key={idx} className="text-[#8C2620]">
              {token}
            </span>
          );
        }
        if (VBA_KEYWORDS.has(token)) {
          return (
            <span key={idx} className="text-[#1D5FA7] font-medium">
              {token}
            </span>
          );
        }
        return <Fragment key={idx}>{token}</Fragment>;
      })}
      {commentPart && <span className="text-excel-green">{commentPart}</span>}
    </>
  );
}

export default function LessonBlocks({ blocks }: { blocks: ContentBlock[] }) {
  return (
    <div className="space-y-4">
      {blocks.map((block, index) => {
        switch (block.type) {
          case "paragraph":
            return (
              <p key={index} className="text-[16px] text-excel-text leading-[1.7]">
                <RichText text={block.text} />
              </p>
            );

          case "subheading":
            return (
              <h3
                key={index}
                className="text-[18px] sm:text-[19px] font-semibold text-excel-text pt-3 leading-[1.35]"
              >
                {block.text}
              </h3>
            );

          case "list": {
            const ListTag = block.ordered ? "ol" : "ul";
            return (
              <ListTag
                key={index}
                className={cn(
                  "space-y-2 pl-6 text-[16px] text-excel-text leading-[1.68]",
                  block.ordered ? "list-decimal" : "list-disc"
                )}
              >
                {block.items.map((item, itemIdx) => (
                  <li key={itemIdx} className="pl-1">
                    <RichText text={item} />
                  </li>
                ))}
              </ListTag>
            );
          }

          case "steps":
            return (
              <div
                key={index}
                className="my-5 rounded-sm border border-excel-border bg-excel-bg-secondary p-4 sm:p-5"
              >
                {block.title && (
                  <p className="text-[14.5px] font-semibold text-excel-green-dark mb-3">
                    {block.title}
                  </p>
                )}
                <ol className="space-y-2.5">
                  {block.items.map((step, stepIdx) => (
                    <li key={stepIdx} className="flex items-start gap-3 text-[15.5px] leading-[1.6]">
                      <span
                        aria-hidden="true"
                        className="mt-0.5 w-6 h-6 rounded-full bg-excel-green text-white text-[12.5px] font-bold flex items-center justify-center shrink-0"
                      >
                        {stepIdx + 1}
                      </span>
                      <span className="text-excel-text">
                        <RichText text={step} />
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            );

          case "illustration": {
            const naturalWidths: Record<string, number> = {
              "excel-interface": 740,
              "ribbon-borders": 580,
              "ribbon-number-format": 580,
              "fill-handle": 632,
              "formula-bar-calc": 520,
              "auto-sum": 540,
              "fonction-si-example": 520,
              "recherchev-example": 640,
              "data-validation-dialog": 600,
              "conditional-formatting-rule": 620,
              "chart-quarterly": 620,
              "pivot-table-fields": 694,
              "vba-editor": 650,
              "vba-msgbox": 332,
            };
            const widthPx = naturalWidths[block.id] ?? 640;

            return (
              <figure key={index} className="my-6">
                <div className="overflow-x-auto">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`/images/illustrations/${block.id}.png`}
                    alt={block.alt}
                    loading="lazy"
                    style={{ maxWidth: `min(100%, ${widthPx}px)` }}
                    className="block h-auto border border-[#D4DAD5] rounded-sm bg-white"
                  />
                </div>
                <figcaption className="mt-2 text-[13.5px] text-excel-text-secondary">
                  {block.caption}
                </figcaption>
              </figure>
            );
          }

          case "table": {
            const activeRef = block.activeCell
              ? parseCellRef(block.activeCell)
              : null;
            const highlightMap = new Map<string, SheetCellStyle>();
            for (const h of block.highlights ?? []) {
              highlightMap.set(h.cell.toUpperCase(), h);
            }
            const borderPreset = block.borderPreset ?? "grid";
            const totalRows = block.rows.length + 1;

            return (
              <figure key={index} className="my-6">
                <div className="overflow-x-auto border border-[#C6D0C7] rounded-sm bg-excel-bg">
                  {block.showGridHeaders && block.formulaBar && (
                    <div className="flex items-center gap-2 px-2.5 py-1.5 bg-[#F2F5F2] border-b border-[#C6D0C7] text-[13px] min-w-max">
                      <span className="px-2 py-0.5 bg-white border border-[#C6D0C7] font-mono font-semibold text-excel-text min-w-[44px] text-center">
                        {block.formulaBar.cell}
                      </span>
                      <span
                        aria-hidden="true"
                        className="font-serif italic font-bold text-excel-text-secondary px-1"
                      >
                        fx
                      </span>
                      <code className="flex-1 px-2.5 py-0.5 bg-white border border-[#C6D0C7] font-mono text-[13.5px] font-semibold text-excel-green-dark">
                        {block.formulaBar.content}
                      </code>
                    </div>
                  )}

                  <table className="w-full border-collapse text-[14px] sm:text-[14.5px]">
                    <thead>
                      {block.showGridHeaders && (
                        <tr className="bg-[#EEF2EE] border-b border-[#C6D0C7] text-[12px] font-mono text-excel-text-secondary">
                          <th
                            scope="col"
                            className="w-9 py-1 px-2 text-center border-r border-[#C6D0C7] font-normal bg-[#E6ECE6]"
                            aria-label="Ligne"
                          />
                          {block.headers.map((_, colIdx) => {
                            const isActiveCol = activeRef?.col === colIdx;
                            return (
                              <th
                                key={colIdx}
                                scope="col"
                                className={cn(
                                  "py-1 px-3 text-center font-normal border-r last:border-r-0 border-[#C6D0C7]",
                                  isActiveCol &&
                                    "bg-[#DCECE2] text-excel-green-dark font-bold border-b-2 border-b-excel-green"
                                )}
                              >
                                {getColumnLetter(colIdx)}
                              </th>
                            );
                          })}
                        </tr>
                      )}

                      <tr
                        className={cn(
                          block.showGridHeaders
                            ? borderPreset === "table-clean"
                              ? "bg-[#EBF4EE] border-b-2 border-excel-green"
                              : "bg-[#F6F8F6] border-b border-[#C6D0C7]"
                            : "bg-excel-bg-secondary border-b border-excel-border"
                        )}
                      >
                        {block.showGridHeaders && (
                          <th
                            scope="row"
                            className={cn(
                              "w-9 py-2 px-2 text-center text-[12px] font-mono font-normal text-excel-text-secondary bg-[#EEF2EE] border-r border-[#C6D0C7]",
                              activeRef?.row === 1 &&
                                "bg-[#DCECE2] text-excel-green-dark font-bold"
                            )}
                          >
                            1
                          </th>
                        )}
                        {block.headers.map((header, colIdx) => {
                          const coord = `${getColumnLetter(colIdx)}1`;
                          const sel = isInRange(colIdx, 1, block.selectedRange);
                          const custom = highlightMap.get(coord);
                          const isAllBorders = borderPreset === "all-borders";
                          const isOuter = borderPreset === "outer-box";

                          return (
                            <th
                              key={colIdx}
                              scope="col"
                              className={cn(
                                "py-2 px-3 font-semibold text-excel-text whitespace-nowrap border-r last:border-r-0",
                                isAllBorders
                                  ? "border border-[#242824]"
                                  : isOuter
                                  ? cn(
                                      "border-t-2 border-t-[#242824] border-b border-b-[#DCE2DC] border-r-[#DCE2DC]",
                                      colIdx === 0 && "border-l-2 border-l-[#242824]",
                                      colIdx === block.headers.length - 1 &&
                                        "border-r-2 border-r-[#242824]"
                                    )
                                  : "border-[#D3DBD4]",
                                getAlignmentClass(block.alignments?.[colIdx]),
                                sel.inside && "bg-[#E2EFE6]",
                                getCellToneClasses(custom)
                              )}
                            >
                              {header}
                            </th>
                          );
                        })}
                      </tr>
                    </thead>

                    <tbody className="bg-excel-bg">
                      {block.rows.map((row, rowIdx) => {
                        const excelRowNum = rowIdx + 2;
                        const isLastRow = excelRowNum === totalRows;
                        const isActiveRow = activeRef?.row === excelRowNum;

                        return (
                          <tr
                            key={rowIdx}
                            className={cn(
                              !block.showGridHeaders &&
                                rowIdx % 2 === 1 &&
                                "bg-excel-bg-secondary/50"
                            )}
                          >
                            {block.showGridHeaders && (
                              <th
                                scope="row"
                                className={cn(
                                  "w-9 py-2 px-2 text-center text-[12px] font-mono font-normal text-excel-text-secondary bg-[#EEF2EE] border-r border-b border-[#C6D0C7]",
                                  isActiveRow &&
                                    "bg-[#DCECE2] text-excel-green-dark font-bold"
                                )}
                              >
                                {excelRowNum}
                              </th>
                            )}

                            {row.map((cell, colIdx) => {
                              const coord = `${getColumnLetter(colIdx)}${excelRowNum}`;
                              const isActive =
                                activeRef?.col === colIdx &&
                                activeRef?.row === excelRowNum;
                              const sel = isInRange(
                                colIdx,
                                excelRowNum,
                                block.selectedRange
                              );
                              const custom = highlightMap.get(coord);
                              const isAllBorders = borderPreset === "all-borders";
                              const isOuter = borderPreset === "outer-box";
                              const isTableClean = borderPreset === "table-clean";

                              return (
                                <td
                                  key={colIdx}
                                  className={cn(
                                    "relative py-2 px-3 text-excel-text align-top",
                                    isAllBorders
                                      ? "border border-[#242824]"
                                      : isOuter
                                      ? cn(
                                          "border-b border-r border-[#DCE2DC]",
                                          colIdx === 0 && "border-l-2 border-l-[#242824]",
                                          colIdx === row.length - 1 &&
                                            "border-r-2 border-r-[#242824]",
                                          isLastRow && "border-b-2 border-b-[#242824]"
                                        )
                                      : isTableClean
                                      ? cn(
                                          "border-b border-r last:border-r-0 border-[#D8E0D9]",
                                          isLastRow &&
                                            "border-t-2 border-t-excel-text font-semibold bg-[#F6F8F6]"
                                        )
                                      : "border-b border-r last:border-r-0 border-[#D8E0D9]",
                                    getAlignmentClass(block.alignments?.[colIdx]),
                                    sel.inside && "bg-[#EBF4EE]",
                                    isFormulaCell(cell) &&
                                      !custom &&
                                      "font-mono text-[13.5px] text-excel-green-dark bg-excel-green-soft/75 whitespace-nowrap",
                                    getCellToneClasses(custom),
                                    custom?.bold && "font-semibold",
                                    isActive &&
                                      "ring-2 ring-inset ring-excel-green bg-white font-medium"
                                  )}
                                >
                                  <RichText text={cell} />
                                  {isActive && (
                                    <span
                                      aria-hidden="true"
                                      className="absolute right-0 bottom-0 w-2 h-2 bg-excel-green"
                                    />
                                  )}
                                </td>
                              );
                            })}
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
                {block.caption && (
                  <figcaption className="mt-2 text-[13.5px] text-excel-text-secondary">
                    {block.caption}
                  </figcaption>
                )}
              </figure>
            );
          }

          case "formula":
            return (
              <div
                key={index}
                className="my-5 rounded-sm border border-[#CBE0D2] border-l-[3px] border-l-excel-green bg-[#F2F7F4] p-4"
              >
                {block.label && (
                  <p className="text-[13.5px] font-semibold text-excel-green-dark mb-1.5">
                    {block.label}
                  </p>
                )}
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1.5">
                  <pre className="overflow-x-auto max-w-full font-mono text-[15px] sm:text-[15.5px] text-excel-green-dark font-semibold bg-white px-2.5 py-1 rounded-sm border border-[#D4E3D9]">
                    <code>{block.formula}</code>
                  </pre>
                  {block.result && (
                    <span className="text-[14px] text-excel-text-secondary italic">
                      (Résultat attendu :{" "}
                      <strong className="not-italic text-excel-text font-semibold">
                        <RichText text={block.result} />
                      </strong>
                      )
                    </span>
                  )}
                </div>
                {block.syntax && (
                  <p className="mt-2 text-[13.5px] text-excel-text-secondary">
                    <span className="font-semibold text-excel-text">Syntaxe : </span>
                    <code className="font-mono text-[13px] text-excel-green-dark break-words">
                      {block.syntax}
                    </code>
                  </p>
                )}
                {block.explanation && (
                  <p className="mt-2 text-[14.5px] text-excel-text leading-relaxed">
                    <RichText text={block.explanation} />
                  </p>
                )}
                {block.commonMistake && (
                  <p className="mt-2 pt-2 border-t border-[#D4E3D9] text-[13.5px] text-[#7A470E] leading-relaxed">
                    <span className="font-semibold">Erreur fréquente : </span>
                    <RichText text={block.commonMistake} />
                  </p>
                )}
              </div>
            );

          case "code": {
            const lines = block.code.split("\n");
            const isVba = block.language === "vba";

            return (
              <div
                key={index}
                className="my-5 rounded-sm border border-excel-border bg-excel-code-bg overflow-hidden"
              >
                <div className="flex items-center justify-between gap-2 px-4 py-2 border-b border-excel-border bg-excel-bg-secondary text-[13px]">
                  <span className="font-semibold text-excel-text">
                    {block.label ?? "Exemple de code"}
                  </span>
                  {block.language && (
                    <span className="font-mono uppercase text-[12px] text-excel-green-dark font-semibold">
                      {block.language}
                    </span>
                  )}
                </div>
                <pre className="p-4 overflow-x-auto font-mono text-[13.5px] sm:text-[14px] leading-[1.6] text-excel-text bg-[#FAFBF9]">
                  <code>
                    {lines.map((line, lineIdx) => (
                      <Fragment key={lineIdx}>
                        {isVba ? renderVbaLine(line) : line}
                        {lineIdx < lines.length - 1 ? "\n" : ""}
                      </Fragment>
                    ))}
                  </code>
                </pre>
                {block.result && (
                  <div className="px-4 py-3 border-t border-excel-border bg-excel-bg text-[14px] text-excel-text leading-relaxed">
                    <span className="font-semibold text-excel-green-dark">
                      Résultat attendu dans Excel :{" "}
                    </span>
                    <RichText text={block.result} />
                  </div>
                )}
              </div>
            );
          }

          case "callout": {
            const borderAccent =
              block.variant === "warning"
                ? "border-l-[#9A5B13]"
                : block.variant === "version"
                ? "border-l-excel-text-secondary"
                : "border-l-excel-green";
            return (
              <aside
                key={index}
                className={cn(
                  "my-5 rounded-sm border border-excel-border border-l-[3px] bg-excel-bg-secondary px-4 py-3.5",
                  borderAccent
                )}
              >
                <p className="text-[14px] font-semibold text-excel-text mb-1">
                  {block.title}
                </p>
                <p className="text-[14.5px] text-excel-text-secondary leading-relaxed">
                  <RichText text={block.text} />
                </p>
              </aside>
            );
          }
        }
      })}
    </div>
  );
}
