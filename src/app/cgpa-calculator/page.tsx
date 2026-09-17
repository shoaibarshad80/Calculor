import type { Metadata } from "next";
import { CalculatorPage } from "@/components/calculator-page";
import { CgpaCalc } from "@/components/calcs-edu";
import { cgpaContent } from "@/lib/calc-content-b";
import { getCalc } from "@/lib/calc-meta";
import { href } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";

const meta = getCalc("cgpa")!;

export const metadata: Metadata = pageMetadata({
  title: "CGPA Calculator — Cumulative GPA Across Semesters",
  description: "Calculate your cumulative GPA (CGPA) across all semesters, weighted by credit hours. Supports 4.0 and 10-point scales with percentage estimates.",
  path: href.calc("cgpa"),
});

export default function CgpaCalculatorPage() {
  return (
    <CalculatorPage meta={meta} intro={"Add each semester's GPA and credits to calculate your credit-weighted cumulative GPA, with a live semester summary and percentage estimate."} content={cgpaContent}>
      <CgpaCalc />
    </CalculatorPage>
  );
}
