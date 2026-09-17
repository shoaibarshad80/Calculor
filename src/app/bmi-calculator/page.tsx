import type { Metadata } from "next";
import { CalculatorPage } from "@/components/calculator-page";
import { BmiCalc } from "@/components/calcs-b";
import { bmiContent } from "@/lib/calc-content-a";
import { getCalc } from "@/lib/calc-meta";
import { href } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";

const meta = getCalc("bmi")!;

export const metadata: Metadata = pageMetadata({
  title: "BMI Calculator — Body Mass Index & Healthy Weight Range",
  description: "Check your Body Mass Index with our free BMI calculator. Enter height in feet and inches and weight in pounds to see your BMI, WHO weight category and healthy weight range.",
  path: href.calc("bmi"),
});

export default function BmiCalculatorPage() {
  return (
    <CalculatorPage meta={meta} intro={"Enter your height in feet and inches and your weight in pounds to get your Body Mass Index, the WHO weight category it falls in, and the healthy weight range for your height."} content={bmiContent}>
      <BmiCalc />
    </CalculatorPage>
  );
}
