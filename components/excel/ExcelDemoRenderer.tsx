import type { ExcelDemoId } from "@/data/demo-types";
import { getExcelDemo } from "@/data/excel-demos";
import ExcelSheetDemo from "./ExcelSheetDemo";
import ExcelCompareDemo from "./ExcelCompareDemo";
import ExcelChartDemo from "./ExcelChartDemo";

interface ExcelDemoRendererProps {
  id: ExcelDemoId;
  compact?: boolean;
}

export default function ExcelDemoRenderer({
  id,
  compact = false,
}: ExcelDemoRendererProps) {
  const demo = getExcelDemo(id);

  switch (demo.kind) {
    case "sheet":
      return (
        <ExcelSheetDemo
          sheet={demo.sheet}
          caption={demo.caption}
          explanation={demo.explanation}
          compact={compact}
        />
      );
    case "compare":
      return <ExcelCompareDemo demo={demo} />;
    case "chart":
      return <ExcelChartDemo demo={demo} compact={compact} />;
  }
}
