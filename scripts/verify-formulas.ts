/**
 * Formula verification suite — every core calculation is asserted against a
 * hand-computed expected value. Run: bun scripts/verify-formulas.ts
 */
import {
  parseNum, fmtNum, parseISODate, daysBetween, ymdDiff, countWeekdays,
  nextBirthday, calcEmi, calcCompound, calcBmiImperial,
} from "../src/lib/calc-helpers";
import { pointForLabel, pointForPercent, getScale, scaleOptions, GRADE_SCALES } from "../src/lib/grade-scales";

let pass = 0;
let fail = 0;

function eq(name: string, got: unknown, expected: unknown, tol = 0) {
  const ok =
    typeof got === "number" && typeof expected === "number" && tol > 0
      ? Math.abs((got as number) - (expected as number)) <= tol
      : got === expected;
  if (ok) { pass++; console.log(`  ok  ${name}`); }
  else { fail++; console.error(`FAIL  ${name}: got ${JSON.stringify(got)}, expected ${JSON.stringify(expected)}`); }
}

console.log("\n— Number parsing/formatting —");
eq("parseNum '1,234.5'", parseNum("1,234.5"), 1234.5);
eq("parseNum '' → null", parseNum(""), null);
eq("parseNum 'abc' → null", parseNum("abc"), null);
eq("fmtNum 16470.09 → 16,470.09", fmtNum(16470.0912, 2), "16,470.09");

console.log("\n— Dates —");
const dob = parseISODate("1995-03-10")!;
const ref = parseISODate("2026-09-14")!;
eq("ymdDiff 1995-03-10 → 2026-09-14", JSON.stringify(ymdDiff(dob, ref)), JSON.stringify({ y: 31, m: 6, d: 4 }));
const d1 = parseISODate("2000-01-15")!;
const d2 = parseISODate("2024-01-14")!;
eq("ymdDiff 2000-01-15 → 2024-01-14 (borrow)", JSON.stringify(ymdDiff(d1, d2)), JSON.stringify({ y: 23, m: 11, d: 30 }));
const leapDob = parseISODate("2004-02-29")!;
const nonLeap = parseISODate("2025-02-28")!;
eq("leap-day birthday → Mar 1 in non-leap", nextBirthday(leapDob, nonLeap).getTime(), parseISODate("2025-03-01")!.getTime());
eq("daysBetween 2026-01-01 → 2026-03-15", daysBetween(parseISODate("2026-01-01")!, parseISODate("2026-03-15")!), 73);
eq("weekdays in 73 days from Thu 2026-01-01", countWeekdays(parseISODate("2026-01-01")!, 73).weekdays, 52);
eq("weekend days in same span", countWeekdays(parseISODate("2026-01-01")!, 73).weekendDays, 21);
eq("parseISODate rejects 2024-02-31", parseISODate("2024-02-31"), null);

console.log("\n— EMI (reducing balance) —");
const emi1 = calcEmi(100000, 6, 120);
eq("EMI 100k @6% 10y = 1110.21", Number(emi1.emi.toFixed(2)), 1110.21, 0.02);
eq("EMI total interest = emi×n − P", Number(emi1.totalInterest.toFixed(2)), Number((emi1.emi * 120 - 100000).toFixed(2)));
const emi2 = calcEmi(1000000, 10.5, 120);
eq("EMI 1M @10.5% 10y = 13493.50", Number(emi2.emi.toFixed(2)), 13493.5, 0.05);
const emi0 = calcEmi(24000, 0, 24);
eq("0% interest → EMI = P/n", Number(emi0.emi.toFixed(2)), 1000);
// amortization invariants: final balance 0, principal sum == P, interest sum == totalInterest
const principalSum = emi1.years.reduce((a, y) => a + y.principal, 0);
const interestSum = emi1.years.reduce((a, y) => a + y.interest, 0);
eq("amortization principal sums to P", Number(principalSum.toFixed(2)), 100000, 0.05);
eq("amortization interest sums to total", Number(interestSum.toFixed(2)), Number(emi1.totalInterest.toFixed(2)), 0.1);
eq("amortization ends at zero balance", Number(emi1.years[emi1.years.length - 1].balance.toFixed(2)), 0, 0.01);

console.log("\n— Compound interest —");
const ci1 = calcCompound(10000, 5, 10, 12, 0);
eq("10k @5% 10y monthly = 16470.09", Number(ci1.futureValue.toFixed(2)), 16470.09, 0.02);
const ci2 = calcCompound(5000, 8, 10, 12, 0);
eq("5k @8% 10y monthly = 11098.20", Number(ci2.futureValue.toFixed(2)), 11098.2, 0.02);
const ci3 = calcCompound(5000, 8, 10, 12, 100);
eq("lump FV unchanged by contributions", Number(ci3.lumpFV.toFixed(2)), 11098.2, 0.02);
eq("contribution FV = 100 × annuity", Number(ci3.contribFV.toFixed(2)), 18294.6, 0.2);
eq("total invested = P + m×N", ci3.totalPrincipal, 17000);
const ci4 = calcCompound(0, 0, 10, 12, 100);
eq("0% rate contributions sum linearly", Number(ci4.futureValue.toFixed(2)), 12000, 0.01);
const ci5 = calcCompound(10000, 5, 10, 1, 0);
eq("10k @5% 10y annually = 16288.95", Number(ci5.futureValue.toFixed(2)), 16288.95, 0.02);

console.log("\n— Grade scales —");
const us = getScale("us-4.0")!;
const mit = getScale("mit-5.0")!;
const ugc = getScale("ugc-in-10")!;
eq("US A = 4.0", pointForLabel(us, "A"), 4);
eq("US A− = 3.7", pointForLabel(us, "A−"), 3.7);
eq("US B+ = 3.3", pointForLabel(us, "B+"), 3.3);
eq("MIT A = 5 (registrar.mit.edu)", pointForLabel(mit, "A"), 5);
eq("MIT B = 4", pointForLabel(mit, "B"), 4);
eq("UGC O = 10", pointForLabel(ugc, "O"), 10);
eq("UGC F = 0", pointForLabel(ugc, "F"), 0);
eq("MIT max = 5", mit.max, 5);
eq("every scale has F/lowest = 0", GRADE_SCALES.every((s) => s.bands[s.bands.length - 1].point === 0), true);
eq("scale options count (US)", scaleOptions(us).length, 11);

console.log("\n— GPA / CGPA / weighted grade (content examples) —");
// GPA example: Maths A(4), Bio B(4), History B+(3), English A−(3)
const gp = { A: 4.0, B: 3.0, "B+": 3.3, "A−": 3.7 };
const qp = 4.0 * 4 + 3.0 * 4 + 3.3 * 3 + 3.7 * 3;
eq("quality points = 49", Number(qp.toFixed(1)), 49);
eq("GPA = 49 / 14 = 3.50", Number((qp / 14).toFixed(2)), 3.5);
// CGPA example: 8.5×22, 9.0×24, 8.8×22
const cqp = 8.5 * 22 + 9.0 * 24 + 8.8 * 22;
eq("CGPA points = 596.6", Number(cqp.toFixed(1)), 596.6);
eq("CGPA = 8.77", Number((cqp / 68).toFixed(2)), 8.77, 0.01);
eq("CGPA→% (×9.5, unrounded) = 83.35", Number(((cqp / 68) * 9.5).toFixed(2)), 83.35);
// Weighted grade example: (92×30 + 85×30)/60 = 88.5
eq("weighted grade = 88.5", Number(((92 * 30 + 85 * 30) / 60).toFixed(1)), 88.5);
// grade needed on final: (9000 − 5310)/40 = 92.25 ≈ 92.3
eq("needed final ≈ 92.25", Number(((9000 - 5310) / 40).toFixed(2)), 92.25);

console.log("\n— BMI (imperial: 703 × lb ÷ in²) —");
// 5'9" = 69 in, 160 lb → 703×160/4761 = 23.6253… → Normal; range 125.3–168.7 lb
const bmi1 = calcBmiImperial(5, 9, 160);
eq("BMI 5'9\" 160 lb = 23.63", Number(bmi1.bmi.toFixed(2)), 23.63, 0.01);
eq("BMI 5'9\" 160 lb → Normal weight", bmi1.category, "Normal weight");
eq("healthy min ≈ 125.29 lb", Number(bmi1.healthyMinLb.toFixed(2)), 125.29, 0.02);
eq("healthy max ≈ 168.63 lb", Number(bmi1.healthyMaxLb.toFixed(2)), 168.63, 0.02);
// 6'0" = 72 in, 200 lb → 703×200/5184 = 27.12 → Overweight
const bmi2 = calcBmiImperial(6, 0, 200);
eq("BMI 6'0\" 200 lb = 27.12", Number(bmi2.bmi.toFixed(2)), 27.12, 0.01);
eq("BMI 6'0\" 200 lb → Overweight", bmi2.category, "Overweight");
// 5'5" = 65 in, 100 lb → 703×100/4225 = 16.64 → Underweight
const bmi3 = calcBmiImperial(5, 5, 100);
eq("BMI 5'5\" 100 lb = 16.64", Number(bmi3.bmi.toFixed(2)), 16.64, 0.01);
eq("BMI 5'5\" 100 lb → Underweight", bmi3.category, "Underweight");
// 5'6" = 66 in, 220 lb → 703×220/4356 = 35.51 → Obese
const bmi4 = calcBmiImperial(5, 6, 220);
eq("BMI 5'6\" 220 lb = 35.51", Number(bmi4.bmi.toFixed(2)), 35.51, 0.01);
eq("BMI 5'6\" 220 lb → Obese", bmi4.category, "Obese");
// boundary: 169 lb @ 69 in = 24.95 → Normal; 170 lb = 25.10 → Overweight (category uses unrounded BMI)
const bmi5 = calcBmiImperial(5, 9, 169);
eq("BMI 5'9\" 169 lb = 24.95 → Normal weight", bmi5.category, "Normal weight");
const bmi6 = calcBmiImperial(5, 9, 170);
eq("BMI 5'9\" 170 lb = 25.10 → Overweight", bmi6.category, "Overweight");
// metric cross-check: 160 lb @ 69 in ≡ 72.5748 kg @ 1.7526 m
const metricCheck = 72.5748 / (1.7526 * 1.7526);
eq("imperial ↔ metric equivalence", Number(metricCheck.toFixed(2)), Number(bmi1.bmi.toFixed(2)), 0.01);

console.log(`\n=== ${pass} passed, ${fail} failed ===`);
process.exit(fail > 0 ? 1 : 0);
