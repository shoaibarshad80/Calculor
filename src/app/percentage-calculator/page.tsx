import type { Metadata } from "next";
import { CalculatorPage } from "@/components/calculator-page";
import { PercentageCalc } from "@/components/calcs-a";
import { percentageContent } from "@/lib/calc-content-a";
import { getCalc } from "@/lib/calc-meta";
import { href } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";

const meta = getCalc("percentage")!;

export const metadata: Metadata = pageMetadata({
  title: "Percentage Calculator — Percent of a Number, Change & More",
  description: "Free percentage calculator: find what is X% of Y, what percent X is of Y, and percentage change between two values. Fast, accurate and mobile-friendly.",
  path: href.calc("percentage"),
});

export default function PercentageCalculatorPage() {
  return (
    <CalculatorPage meta={meta} intro={"Work out percentages three ways: a percentage of a number, one number as a percentage of another, and the percentage change between two values."} content={percentageContent}>
      <PercentageCalc />
    </CalculatorPage>
  );
}
