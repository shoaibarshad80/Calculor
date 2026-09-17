import type { Metadata } from "next";
import { CalculatorPage } from "@/components/calculator-page";
import { EmiCalc } from "@/components/calcs-a";
import { emiContent } from "@/lib/calc-content-a";
import { getCalc } from "@/lib/calc-meta";
import { href } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";

const meta = getCalc("emi")!;

export const metadata: Metadata = pageMetadata({
  title: "EMI Calculator — Monthly Loan Payments & Total Interest",
  description: "Use our free EMI calculator to estimate your monthly loan payment, total interest and full amortization schedule for home, car or personal loans.",
  path: href.calc("emi"),
});

export default function EmiCalculatorPage() {
  return (
    <CalculatorPage meta={meta} intro={"Enter a loan amount, interest rate and tenure to get your monthly EMI, total interest and a year-by-year amortization breakdown."} content={emiContent}>
      <EmiCalc />
    </CalculatorPage>
  );
}
