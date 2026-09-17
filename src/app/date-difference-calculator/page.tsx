import type { Metadata } from "next";
import { CalculatorPage } from "@/components/calculator-page";
import { DateDiffCalc } from "@/components/calcs-c";
import { dateDifferenceContent } from "@/lib/calc-content-b";
import { getCalc } from "@/lib/calc-meta";
import { href } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";

const meta = getCalc("date-difference")!;

export const metadata: Metadata = pageMetadata({
  title: "Date Difference Calculator — Days Between Two Dates",
  description: "Find the number of days, weeks, months and years between two dates, plus business days. Perfect for deadlines, countdowns and planning.",
  path: href.calc("date-difference"),
});

export default function DateDifferenceCalculatorPage() {
  return (
    <CalculatorPage meta={meta} intro={"Pick two dates to get the exact duration in years, months and days, total days, weeks and business days between them."} content={dateDifferenceContent}>
      <DateDiffCalc />
    </CalculatorPage>
  );
}
