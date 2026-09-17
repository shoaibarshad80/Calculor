import type { Metadata } from "next";
import { CalculatorPage } from "@/components/calculator-page";
import { DiscountCalc } from "@/components/calcs-c";
import { discountContent } from "@/lib/calc-content-b";
import { getCalc } from "@/lib/calc-meta";
import { href } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";

const meta = getCalc("discount")!;

export const metadata: Metadata = pageMetadata({
  title: "Discount Calculator — Sale Price & Savings",
  description: "Find the final sale price and your savings with our discount calculator. Percent-off and fixed-amount discounts, with the effective discount shown.",
  path: href.calc("discount"),
});

export default function DiscountCalculatorPage() {
  return (
    <CalculatorPage meta={meta} intro={"Enter the original price and the discount to see the final price and exactly how much you save."} content={discountContent}>
      <DiscountCalc />
    </CalculatorPage>
  );
}
