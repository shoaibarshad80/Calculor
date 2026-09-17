/**
 * One-off generator: creates the 10 calculator route pages + the new
 * /grade-calculator page. Each page has unique title/description/intro,
 * renders the shared CalculatorPage template with its client calculator.
 */
const fs = require("fs");
const path = require("path");

const PAGES = [
  {
    slug: "percentage",
    comp: "PercentageCalc", compFile: "@/components/calcs-a",
    content: "percentageContent", contentFile: "@/lib/calc-content-a",
    title: "Percentage Calculator — Percent of a Number, Change & More",
    desc: "Free percentage calculator: find what is X% of Y, what percent X is of Y, and percentage change between two values. Fast, accurate and mobile-friendly.",
    intro: "Work out percentages three ways: a percentage of a number, one number as a percentage of another, and the percentage change between two values.",
  },
  {
    slug: "age",
    comp: "AgeCalc", compFile: "@/components/calcs-a",
    content: "ageContent", contentFile: "@/lib/calc-content-a",
    title: "Age Calculator — Exact Age in Years, Months & Days",
    desc: "Calculate your exact age in years, months and days from your date of birth — plus total weeks, days and your next birthday countdown.",
    intro: "Enter a date of birth to get an exact age in years, months and days — plus totals in weeks and days and a next-birthday countdown.",
  },
  {
    slug: "emi",
    comp: "EmiCalc", compFile: "@/components/calcs-a",
    content: "emiContent", contentFile: "@/lib/calc-content-a",
    title: "EMI Calculator — Monthly Loan Payments & Total Interest",
    desc: "Use our free EMI calculator to estimate your monthly loan payment, total interest and full amortization schedule for home, car or personal loans.",
    intro: "Enter a loan amount, interest rate and tenure to get your monthly EMI, total interest and a year-by-year amortization breakdown.",
  },
  {
    slug: "bmi",
    comp: "BmiCalc", compFile: "@/components/calcs-b",
    content: "bmiContent", contentFile: "@/lib/calc-content-a",
    title: "BMI Calculator — Body Mass Index & Healthy Weight Range",
    desc: "Check your Body Mass Index with our free BMI calculator. Metric and imperial units, WHO weight categories and the healthy weight range for your height.",
    intro: "Enter your height and weight to get your Body Mass Index, the WHO weight category it falls in, and the healthy weight range for your height.",
  },
  {
    slug: "gpa",
    comp: "UniversityGpaCalc", compFile: "@/components/calcs-edu", gpa: true,
    content: "gpaContent", contentFile: "@/lib/calc-content-a",
    title: "GPA Calculator — Calculate Your College & University GPA",
    desc: "Use our free GPA calculator to calculate semester GPA using credit hours and grade points. Fast, simple and mobile-friendly.",
    intro: "Add your courses with credit hours and grades to calculate your semester GPA — with per-course grade points and totals updating live.",
  },
  {
    slug: "cgpa",
    comp: "CgpaCalc", compFile: "@/components/calcs-edu",
    content: "cgpaContent", contentFile: "@/lib/calc-content-b",
    title: "CGPA Calculator — Cumulative GPA Across Semesters",
    desc: "Calculate your cumulative GPA (CGPA) across all semesters, weighted by credit hours. Supports 4.0 and 10-point scales with percentage estimates.",
    intro: "Add each semester's GPA and credits to calculate your credit-weighted cumulative GPA, with a live semester summary and percentage estimate.",
  },
  {
    slug: "grade",
    comp: "GradeCalc", compFile: "@/components/calcs-edu",
    content: "gradeContent", contentFile: "@/lib/calc-content-b",
    title: "Grade Calculator — Weighted Final Grade & Letter Estimate",
    desc: "Calculate your weighted final grade from tests, homework and exams. See your percentage, estimated letter grade and remaining course weight.",
    intro: "Enter each assessment with its score and weight to calculate your weighted final grade — ideal for syllabus-based courses.",
  },
  {
    slug: "compound-interest",
    comp: "CompoundCalc", compFile: "@/components/calcs-c",
    content: "compoundInterestContent", contentFile: "@/lib/calc-content-b",
    title: "Compound Interest Calculator — Future Value & Growth",
    desc: "Project the growth of your savings with our compound interest calculator — yearly, monthly, weekly or daily compounding plus optional monthly deposits.",
    intro: "Enter a starting amount, rate and time to project compound growth, with optional monthly contributions and a year-by-year table.",
  },
  {
    slug: "discount",
    comp: "DiscountCalc", compFile: "@/components/calcs-c",
    content: "discountContent", contentFile: "@/lib/calc-content-b",
    title: "Discount Calculator — Sale Price & Savings",
    desc: "Find the final sale price and your savings with our discount calculator. Percent-off and fixed-amount discounts, with the effective discount shown.",
    intro: "Enter the original price and the discount to see the final price and exactly how much you save.",
  },
  {
    slug: "salary",
    comp: "SalaryCalc", compFile: "@/components/calcs-c",
    content: "salaryContent", contentFile: "@/lib/calc-content-b",
    title: "Salary Calculator — Take-Home Pay & Deductions",
    desc: "Work out your take-home pay from gross salary with our salary calculator: deductions, net monthly income, weekly pay and hourly rate.",
    intro: "Enter your gross salary and deduction rates to see your real take-home pay per month, week and hour.",
  },
  {
    slug: "date-difference",
    comp: "DateDiffCalc", compFile: "@/components/calcs-c",
    content: "dateDifferenceContent", contentFile: "@/lib/calc-content-b",
    title: "Date Difference Calculator — Days Between Two Dates",
    desc: "Find the number of days, weeks, months and years between two dates, plus business days. Perfect for deadlines, countdowns and planning.",
    intro: "Pick two dates to get the exact duration in years, months and days, total days, weeks and business days between them.",
  },
];

function render(p) {
  const calcComp = p.gpa
    ? `      <UniversityGpaCalc initialScaleId="us-4.0" />`
    : `      <${p.comp} />`;
  return `import type { Metadata } from "next";
import { CalculatorPage } from "@/components/calculator-page";
import { ${p.comp} } from "${p.compFile}";
import { ${p.content} } from "${p.contentFile}";
import { getCalc } from "@/lib/calc-meta";
import { href } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";

const meta = getCalc("${p.slug}")!;

export const metadata: Metadata = pageMetadata({
  title: "${p.title}",
  description: "${p.desc}",
  path: href.calc("${p.slug}"),
});

export default function ${p.slug
    .split("-")
    .map((w) => w[0].toUpperCase() + w.slice(1))
    .join("")}CalculatorPage() {
  return (
    <CalculatorPage meta={meta} intro={"${p.intro.replace(/"/g, '\\"')}"} content={${p.content}}>
${calcComp}
    </CalculatorPage>
  );
}
`;
}

const appDir = "/home/z/my-project/src/app";
for (const p of PAGES) {
  const dir = path.join(appDir, `${p.slug}-calculator`);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "page.tsx"), render(p));
  console.log("created", `${p.slug}-calculator/page.tsx`);
}
console.log("done");
