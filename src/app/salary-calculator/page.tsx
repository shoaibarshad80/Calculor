import type { Metadata } from "next";
import { CalculatorPage } from "@/components/calculator-page";
import { SalaryCalc } from "@/components/calcs-c";
import { salaryContent } from "@/lib/calc-content-b";
import { getCalc } from "@/lib/calc-meta";
import { href } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";

const meta = getCalc("salary")!;

export const metadata: Metadata = pageMetadata({
  title: "Salary Calculator — Take-Home Pay & Deductions",
  description: "Work out your take-home pay from gross salary with our salary calculator: deductions, net monthly income, weekly pay and hourly rate.",
  path: href.calc("salary"),
});

export default function SalaryCalculatorPage() {
  return (
    <CalculatorPage meta={meta} intro={"Enter your gross salary and deduction rates to see your real take-home pay per month, week and hour."} content={salaryContent}>
      <SalaryCalc />
    </CalculatorPage>
  );
}
