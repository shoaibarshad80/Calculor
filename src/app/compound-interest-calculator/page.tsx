import type { Metadata } from "next";
import { CalculatorPage } from "@/components/calculator-page";
import { CompoundCalc } from "@/components/calcs-c";
import { compoundInterestContent } from "@/lib/calc-content-b";
import { getCalc } from "@/lib/calc-meta";
import { href } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";

const meta = getCalc("compound-interest")!;

export const metadata: Metadata = pageMetadata({
  title: "Compound Interest Calculator — Future Value & Growth",
  description: "Project the growth of your savings with our compound interest calculator — yearly, monthly, weekly or daily compounding plus optional monthly deposits.",
  path: href.calc("compound-interest"),
});

export default function CompoundInterestCalculatorPage() {
  return (
    <CalculatorPage meta={meta} intro={"Enter a starting amount, rate and time to project compound growth, with optional monthly contributions and a year-by-year table."} content={compoundInterestContent}>
      <CompoundCalc />
    </CalculatorPage>
  );
}
