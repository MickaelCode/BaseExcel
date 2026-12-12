"use client";

import { useState } from "react";
import type { DemoCellHighlight, ExcelSheetData } from "@/data/demo-types";
import { cn } from "@/lib/utils";

function colLetterToIndex(col: string): number {
  let result = 0;
  const upper = col.trim().toUpperCase();
  for (let i = 0; i < upper.length; i++) {
    result = result * 26 + (upper.charCodeAt(i) - 64);
  }
  return result - 1;
}

function indexToColLetter(index: number): string {
  let n = index + 1;
  let str = "";
  while (n > 0) {
    const rem = (n - 1) % 26;
    str = String.fromCharCode(65 + rem) + str;
    n = Math.floor((n - 1) / 26);
  }
  return str;
}

function parseCellRef(ref: string): { col: number; row: number } | null {
  const match = /^([A-Z]+)(\d+)$/.exec(ref.trim().toUpperCase());
  if (!match) return null;
  return { col: colLetterToIndex(match[1]), row: Number(match[2]) };
}

function getRangeBounds(
  colIdx: number,
  rowNum: number,
  range?: string
): {
  inside: boolean;
  top: boolean;
  bottom: boolean;
  left: boolean;
  right: boolean;
} {
  const empty = {
    inside: false,
    top: false,
    bottom: false,
    left: false,
    right: false,
  };
  if (!range) return empty;
  const parts = range.split(":");
  const start = parseCellRef(parts[0]);
  const end = parseCellRef(parts[1] ?? parts[0]);
  if (!start || !end) return empty;

  const minC = Math.min(start.col, end.col);
  const maxC = Math.max(start.col, end.col);
  const minR = Math.min(start.row, end.row);
  const maxR = Math.max(start.row, end.row);

  const inside =
    colIdx >= minC && colIdx <= maxC && rowNum >= minR && rowNum <= maxR;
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

function getToneClasses(highlight?: DemoCellHighlight): string {
  if (!highlight) return "";
  switch (highlight.tone) {
    case "formula":
      return "bg-excel-green-soft text-excel-green-dark font-mono font-medium";
    case "result":
      return "bg-[#ECF7F0] text-excel-green-dark font-semibold";
    case "ref-blue":
      return "bg-[#EBF3FC] text-[#1D5FA7] ring-1 ring-inset ring-[#1D5FA7]";
    case "ref-red":
      return "bg-[#FCEEEB] text-[#B4342D] ring-1 ring-inset ring-[#B4342D]";
    case "header":
      return "bg-[#EBF4EE] font-semibold text-excel-text";
    case "alert":
      return "bg-[#FCE8E6] text-[#9B1C1C] font-semibold";
    case "duplicate":
      return "bg-[#FEF3C7] text-[#92400E] font-semibold";
    case "spill":
      return "bg-[#F0F7FF] text-[#1E4E8C] font-medium";
    case "muted":
      return "text-excel-text-secondary bg-[#FAFAFA]";
    default:
      return "";
  }
}

interface ExcelSheetBoardProps {
  sheet: ExcelSheetData;
  compact?: boolean;
  badgeLabel?: string;
}

export function ExcelSheetBoard({
  sheet,
  compact = false,
  badgeLabel,
}: ExcelSheetBoardProps) {
  const [showFormulas, setShowFormulas] = useState(false);

  const hasFormulaToggle = Boolean(sheet.formulaRows && !compact);
  const displayedRows =
    showFormulas && sheet.formulaRows ? sheet.formulaRows : sheet.rows;

  const startColIdx = sheet.startCol ? colLetterToIndex(sheet.startCol) : 0;
  const startRowNum = sheet.startRow ?? 1;

  const activeRef = sheet.activeCell ? parseCellRef(sheet.activeCell) : null;
  const highlightMap = new Map<string, DemoCellHighlight>();
  for (const h of sheet.highlights ?? []) {
    highlightMap.set(h.cell.toUpperCase(), h);
  }

  const borderPreset = sheet.borderPreset ?? "grid";
  const isStructured = borderPreset === "structured-table";
  const isAllBorders = borderPreset === "all-borders";
  const isOuter = borderPreset === "outer-box";
  const isTableClean = borderPreset === "table-clean";

  const totalExcelRows = displayedRows.length + 1;
  const lastExcelRowNum = sheet.rowNumbers
    ? sheet.rowNumbers[sheet.rowNumbers.length - 1]
    : startRowNum + displayedRows.length;

  return (
    <div className="rounded-sm border border-[#BFCBC1] bg-white overflow-hidden shadow-[0_1px_2px_rgba(16,40,24,0.04)]">
      {/* En-tête de démonstration + bouton formules/résultats */}
      {(sheet.title || badgeLabel || hasFormulaToggle) && (
        <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-1.5 bg-[#EBF3ED] border-b border-[#C6D5C9]">
          <div className="flex items-center gap-2 min-w-0">
            {badgeLabel && (
              <span className="inline-block px-2 py-0.5 rounded-sm bg-excel-green text-white text-[11px] font-bold uppercase tracking-wide shrink-0">
                {badgeLabel}
              </span>
            )}
            {sheet.title && (
              <span className="text-[12.5px] font-semibold text-excel-green-dark truncate">
                {sheet.title}
              </span>
            )}
          </div>

          {hasFormulaToggle && (
            <div
              className="inline-flex rounded-sm border border-[#B7CCBC] bg-white p-0.5 text-[11.5px]"
              role="group"
              aria-label="Mode d'affichage des cellules"
            >
              <button
                type="button"
                onClick={() => setShowFormulas(false)}
                aria-pressed={!showFormulas}
                className={cn(
                  "px-2 py-0.5 rounded-[2px] font-medium transition-colors",
                  !showFormulas
                    ? "bg-excel-green text-white"
                    : "text-excel-text-secondary hover:text-excel-text"
                )}
              >
                Résultats
              </button>
              <button
                type="button"
                onClick={() => setShowFormulas(true)}
                aria-pressed={showFormulas}
                className={cn(
                  "px-2 py-0.5 rounded-[2px] font-medium transition-colors",
                  showFormulas
                    ? "bg-excel-green text-white"
                    : "text-excel-text-secondary hover:text-excel-text"
                )}
              >
                Formules
              </button>
            </div>
          )}
        </div>
      )}

      {/* Barre de formule Excel authentique */}
      {sheet.formulaBar && (
        <div className="flex items-center gap-2 px-2.5 py-1.5 bg-[#F4F6F4] border-b border-[#C6D0C7] text-[12.5px] overflow-x-auto">
          <span
            className="px-2 py-0.5 bg-white border border-[#C6D0C7] font-mono font-semibold text-excel-text min-w-[44px] text-center shrink-0"
            title="Zone Nom (cellule active)"
          >
            {sheet.formulaBar.cell}
          </span>
          <span
            aria-hidden="true"
            className="font-serif italic font-bold text-[#5C6B61] px-0.5 shrink-0 select-none"
          >
            fx
          </span>
          <code className="flex-1 min-w-0 px-2.5 py-0.5 bg-white border border-[#C6D0C7] font-mono text-[12.5px] sm:text-[13px] font-semibold text-excel-green-dark whitespace-nowrap overflow-x-auto">
            {sheet.formulaBar.content}
          </code>
        </div>
      )}

      {/* Grille de feuille de calcul */}
      <div className="overflow-x-auto">
        <table
          className={cn(
            "w-full border-collapse",
            compact ? "text-[12.5px]" : "text-[13.5px] sm:text-[14px]"
          )}
        >
          <thead>
            {/* Lettres de colonnes Excel (A, B, C...) */}
            <tr className="bg-[#EEF2EE] border-b border-[#C6D0C7] text-[11.5px] font-mono text-excel-text-secondary select-none">
              <th
                scope="col"
                className="w-8 py-1 px-1.5 text-center border-r border-[#C6D0C7] font-normal bg-[#E4EAE4]"
                aria-label="Ligne"
              />
              {sheet.headers.map((_, colOffset) => {
                const absCol = startColIdx + colOffset;
                const isActiveCol = activeRef?.col === absCol;
                return (
                  <th
                    key={colOffset}
                    scope="col"
                    className={cn(
                      "py-1 px-2.5 text-center font-normal border-r last:border-r-0 border-[#C6D0C7]",
                      isActiveCol &&
                        "bg-[#DCECE2] text-excel-green-dark font-bold border-b-2 border-b-excel-green"
                    )}
                  >
                    {indexToColLetter(absCol)}
                  </th>
                );
              })}
            </tr>

            {/* Ligne d'en-têtes (ligne 1 par défaut) */}
            <tr
              className={cn(
                isStructured
                  ? "bg-excel-green text-white border-b border-excel-green-dark"
                  : isTableClean
                  ? "bg-[#EBF4EE] border-b-2 border-excel-green"
                  : "bg-[#F6F8F6] border-b border-[#C6D0C7]"
              )}
            >
              <th
                scope="row"
                className={cn(
                  "w-8 py-1.5 px-1.5 text-center text-[11.5px] font-mono font-normal text-excel-text-secondary bg-[#EEF2EE] border-r border-[#C6D0C7] select-none",
                  activeRef?.row === startRowNum &&
                    "bg-[#DCECE2] text-excel-green-dark font-bold"
                )}
              >
                {startRowNum}
              </th>
              {sheet.headers.map((header, colOffset) => {
                const absCol = startColIdx + colOffset;
                const coord = `${indexToColLetter(absCol)}${startRowNum}`;
                const sel = getRangeBounds(absCol, startRowNum, sheet.selectedRange);
                const custom = highlightMap.get(coord);
                const isFiltered = sheet.activeFilterColumns?.includes(colOffset);

                return (
                  <th
                    key={colOffset}
                    scope="col"
                    className={cn(
                      compact ? "py-1.5 px-2" : "py-2 px-3",
                      "font-semibold whitespace-nowrap border-r last:border-r-0",
                      isStructured
                        ? "text-white border-excel-green-dark/40"
                        : "text-excel-text",
                      isAllBorders
                        ? "border border-[#242824]"
                        : isOuter
                        ? cn(
                            "border-t-2 border-t-[#242824] border-b border-b-[#DCE2DC] border-r-[#DCE2DC]",
                            colOffset === 0 && "border-l-2 border-l-[#242824]",
                            colOffset === sheet.headers.length - 1 &&
                              "border-r-2 border-r-[#242824]"
                          )
                        : !isStructured && "border-[#D3DBD4]",
                      getAlignmentClass(sheet.alignments?.[colOffset]),
                      !isStructured && sel.inside && "bg-[#E2EFE6]",
                      !isStructured && getToneClasses(custom)
                    )}
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <span>{header}</span>
                      {sheet.filterHeaders && (
                        <span
                          aria-hidden="true"
                          className={cn(
                            "inline-flex items-center justify-center w-4 h-4 rounded-[2px] text-[10px] leading-none",
                            isStructured
                              ? isFiltered
                                ? "bg-white text-excel-green-dark font-bold"
                                : "bg-white/20 text-white"
                              : isFiltered
                              ? "bg-excel-green text-white font-bold"
                              : "bg-[#E6ECE7] text-excel-text-secondary border border-[#C6D0C7]"
                          )}
                          title={isFiltered ? "Filtre actif" : "Menu filtre"}
                        >
                          {isFiltered ? "⧩" : "▾"}
                        </span>
                      )}
                    </span>
                  </th>
                );
              })}
            </tr>
          </thead>

          <tbody className="bg-white">
            {displayedRows.map((row, rowOffset) => {
              const excelRowNum =
                sheet.rowNumbers?.[rowOffset] ?? startRowNum + rowOffset + 1;
              const isLastRow = excelRowNum === lastExcelRowNum;
              const isActiveRow = activeRef?.row === excelRowNum;
              const isTotalRow = Boolean(sheet.hasTotalRow && isLastRow);
              const isFilteredRowNumber = Boolean(
                sheet.activeFilterColumns?.length && !isTotalRow
              );

              return (
                <tr
                  key={rowOffset}
                  className={cn(
                    isStructured &&
                      !isTotalRow &&
                      rowOffset % 2 === 1 &&
                      "bg-[#F3F8F5]",
                    isTotalRow && "bg-[#EAF3ED] font-semibold"
                  )}
                >
                  <th
                    scope="row"
                    className={cn(
                      "w-8 py-1.5 px-1.5 text-center text-[11.5px] font-mono font-normal bg-[#EEF2EE] border-r border-b border-[#C6D0C7] select-none",
                      isFilteredRowNumber
                        ? "text-[#1D5FA7] font-semibold"
                        : "text-excel-text-secondary",
                      isActiveRow &&
                        "bg-[#DCECE2] text-excel-green-dark font-bold"
                    )}
                  >
                    {excelRowNum}
                  </th>

                  {row.map((cell, colOffset) => {
                    const absCol = startColIdx + colOffset;
                    const coord = `${indexToColLetter(absCol)}${excelRowNum}`;
                    const isActive =
                      activeRef?.col === absCol &&
                      activeRef?.row === excelRowNum;
                    const sel = getRangeBounds(
                      absCol,
                      excelRowNum,
                      sheet.selectedRange
                    );
                    const spill = getRangeBounds(
                      absCol,
                      excelRowNum,
                      sheet.spillRange
                    );
                    const custom = highlightMap.get(coord);
                    const isFormulaValue = cell.startsWith("=");

                    return (
                      <td
                        key={colOffset}
                        className={cn(
                          "relative align-middle whitespace-nowrap text-excel-text",
                          compact ? "py-1.5 px-2" : "py-2 px-3",
                          isAllBorders
                            ? "border border-[#242824]"
                            : isOuter
                            ? cn(
                                "border-b border-r border-[#DCE2DC]",
                                colOffset === 0 &&
                                  "border-l-2 border-l-[#242824]",
                                colOffset === row.length - 1 &&
                                  "border-r-2 border-r-[#242824]",
                                isLastRow && "border-b-2 border-b-[#242824]"
                              )
                            : isTableClean
                            ? cn(
                                "border-b border-r last:border-r-0 border-[#D8E0D9]",
                                isLastRow &&
                                  "border-t-2 border-t-excel-text font-semibold bg-[#F6F8F6]"
                              )
                            : isTotalRow
                            ? "border-t-2 border-t-excel-green border-b-2 border-b-excel-green-dark border-r last:border-r-0 border-[#C6D5C9]"
                            : "border-b border-r last:border-r-0 border-[#D8E0D9]",
                          getAlignmentClass(sheet.alignments?.[colOffset]),
                          sel.inside && "bg-[#E6F3EA]",
                          sel.top && "border-t-2 border-t-excel-green",
                          sel.bottom && "border-b-2 border-b-excel-green",
                          sel.left && "border-l-2 border-l-excel-green",
                          sel.right && "border-r-2 border-r-excel-green",
                          spill.inside && "bg-[#F0F7FF]",
                          spill.top && "border-t-2 border-t-[#2B6CB0]",
                          spill.bottom && "border-b-2 border-b-[#2B6CB0]",
                          spill.left && "border-l-2 border-l-[#2B6CB0]",
                          spill.right && "border-r-2 border-r-[#2B6CB0]",
                          isFormulaValue &&
                            !custom &&
                            "font-mono text-[12.5px] sm:text-[13px] text-excel-green-dark bg-excel-green-soft/80",
                          getToneClasses(custom),
                          custom?.bold && "font-semibold",
                          isActive &&
                            "ring-2 ring-inset ring-excel-green bg-white font-semibold"
                        )}
                      >
                        {typeof custom?.dataBarPercent === "number" && (
                          <span
                            aria-hidden="true"
                            style={{
                              width: `${Math.max(
                                4,
                                Math.min(100, custom.dataBarPercent)
                              )}%`,
                            }}
                            className="absolute inset-y-1 left-1 rounded-[2px] bg-[#BCE3CA] pointer-events-none"
                          />
                        )}
                        <span className="relative z-10">{cell || "\u00A0"}</span>

                        {/* Poignée de recopie verte Excel sur la cellule active */}
                        {isActive && (
                          <span
                            aria-hidden="true"
                            className="absolute right-0 bottom-0 w-2 h-2 bg-excel-green z-20"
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

      {/* Note de lignes masquées par filtre + onglet de feuille en bas */}
      {(sheet.sheetTab || sheet.hiddenRowsNote) && (
        <div className="flex flex-wrap items-center justify-between gap-2 px-2.5 py-1 bg-[#F1F4F1] border-t border-[#C6D0C7] text-[11.5px] text-excel-text-secondary">
          {sheet.sheetTab ? (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-white border border-b-0 border-[#C6D0C7] rounded-t-[2px] text-excel-green-dark font-semibold border-t-2 border-t-excel-green">
              {sheet.sheetTab}
            </span>
          ) : (
            <span />
          )}
          {sheet.hiddenRowsNote && (
            <span className="text-[11.5px] italic text-excel-text-secondary">
              {sheet.hiddenRowsNote}
            </span>
          )}
          {!sheet.hiddenRowsNote && !compact && (
            <span className="text-[11px] font-mono text-excel-text-secondary">
              {totalExcelRows} lignes × {sheet.headers.length} col.
            </span>
          )}
        </div>
      )}
    </div>
  );
}

interface ExcelSheetDemoProps {
  sheet: ExcelSheetData;
  caption: string;
  explanation?: string;
  compact?: boolean;
}

export default function ExcelSheetDemo({
  sheet,
  caption,
  explanation,
  compact = false,
}: ExcelSheetDemoProps) {
  return (
    <figure className={compact ? "my-3" : "my-6"}>
      <ExcelSheetBoard sheet={sheet} compact={compact} />
      <figcaption className="mt-2 text-[13.5px] text-excel-text-secondary leading-relaxed">
        <span className="font-medium text-excel-text">{caption}</span>
        {explanation && (
          <span className="block mt-1 text-[13px] text-excel-text-secondary">
            {explanation}
          </span>
        )}
      </figcaption>
    </figure>
  );
}
