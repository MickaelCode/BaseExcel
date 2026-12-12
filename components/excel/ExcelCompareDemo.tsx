import type { ExcelCompareDemoConfig } from "@/data/demo-types";
import { ExcelSheetBoard } from "./ExcelSheetDemo";

interface ExcelCompareDemoProps {
  demo: ExcelCompareDemoConfig;
}

export default function ExcelCompareDemo({ demo }: ExcelCompareDemoProps) {
  return (
    <figure className="my-6">
      {demo.connectorLabel && (
        <div className="mb-2.5 flex items-center gap-2 text-[12.5px]">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-sm bg-excel-green-soft border border-[#CBE0D2] font-mono font-semibold text-excel-green-dark">
            {demo.connectorLabel}
          </span>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
        <div className="min-w-0">
          <ExcelSheetBoard sheet={demo.leftSheet} badgeLabel={demo.leftLabel} />
        </div>
        <div className="min-w-0">
          <ExcelSheetBoard
            sheet={demo.rightSheet}
            badgeLabel={demo.rightLabel}
          />
        </div>
      </div>

      <figcaption className="mt-2.5 text-[13.5px] text-excel-text-secondary leading-relaxed">
        <span className="font-medium text-excel-text">{demo.caption}</span>
        {demo.explanation && (
          <span className="block mt-1 text-[13px] text-excel-text-secondary">
            {demo.explanation}
          </span>
        )}
      </figcaption>
    </figure>
  );
}
