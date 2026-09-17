import type { Metadata } from "next";
import { CalculatorPage } from "@/components/calculator-page";
import { AgeCalc } from "@/components/calcs-a";
import { ageContent } from "@/lib/calc-content-a";
import { getCalc } from "@/lib/calc-meta";
import { href } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";

const meta = getCalc("age")!;

export const metadata: Metadata = pageMetadata({
  title: "Age Calculator — Exact Age in Years, Months & Days",
  description: "Calculate your exact age in years, months and days from your date of birth — plus total weeks, days and your next birthday countdown.",
  path: href.calc("age"),
});

export default function AgeCalculatorPage() {
  return (
    <CalculatorPage meta={meta} intro={"Enter a date of birth to get an exact age in years, months and days — plus totals in weeks and days and a next-birthday countdown."} content={ageContent}>
      <AgeCalc />
    </CalculatorPage>
  );
}
