import type { Metadata } from "next";
import { CalculatorPage } from "@/components/calculator-page";
import { GradeCalc } from "@/components/calcs-edu";
import { gradeContent } from "@/lib/calc-content-b";
import { getCalc } from "@/lib/calc-meta";
import { href } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";

const meta = getCalc("grade")!;

export const metadata: Metadata = pageMetadata({
  title: "Grade Calculator — Weighted Final Grade & Letter Estimate",
  description: "Calculate your weighted final grade from tests, homework and exams. See your percentage, estimated letter grade and remaining course weight.",
  path: href.calc("grade"),
});

export default function GradeCalculatorPage() {
  return (
    <CalculatorPage meta={meta} intro={"Enter each assessment with its score and weight to calculate your weighted final grade — ideal for syllabus-based courses."} content={gradeContent}>
      <GradeCalc />
    </CalculatorPage>
  );
}
