import * as React from "react";
import type { FaqItem } from "@/components/calc-ui";
import { ExampleCard, FormulaBox } from "@/components/calc-ui";

export interface CalcContent {
  whatIs: React.ReactNode;
  howTo: string[];
  formula: React.ReactNode;
  example: React.ReactNode;
  faqs: FaqItem[];
}

/* ================================================================== */
/* 1. Percentage Calculator                                            */
/* ================================================================== */

export const percentageContent: CalcContent = {
  whatIs: (
    <>
      <p>
        A percentage is a way of expressing a number as a fraction of 100. The word comes from the
        Latin <em>per centum</em>, meaning "per hundred" — so 25% simply means 25 out of every 100.
        Percentages make it easy to compare values of very different sizes, which is why they appear
        everywhere: discounts at the store, exam scores, interest rates, statistics reports and
        battery indicators.
      </p>
      <p>
        Most percentage questions fall into one of three types, and this calculator handles all of
        them. First, <strong>finding a percentage of a number</strong> — for example, working out a
        15% tip on a restaurant bill. Second, <strong>finding what percent one number is of
        another</strong> — for example, scoring 42 out of 50 on a test. Third,{" "}
        <strong>percentage change</strong> — for example, checking how much a price, salary or
        website traffic has increased or decreased between two points in time. Instead of memorising
        three different formulas, just pick the mode that matches your question, enter your two
        numbers, and get an instant, accurate answer.
      </p>
    </>
  ),
  howTo: [
    "Choose the calculation type: \"What is P% of X\", \"X is what % of Y\", or \"Percentage change\".",
    "Enter the first value in the top input — for example, the percentage or the part value.",
    "Enter the second value in the next input, such as the total amount or the new value.",
    "Click the Calculate button (or press Enter) to see the result instantly.",
    "Use Reset to clear the fields and start a new calculation.",
  ],
  formula: (
    <>
      <FormulaBox caption="Percentage of a number">P% of X = (P ÷ 100) × X</FormulaBox>
      <FormulaBox caption="One number as a percentage of another">X as % of Y = (X ÷ Y) × 100</FormulaBox>
      <FormulaBox caption="Percentage change from X to Y">Change % = ((Y − X) ÷ X) × 100</FormulaBox>
      <p>
        In every formula, the key idea is the same: convert the percentage to a decimal by dividing
        by 100, then multiply or divide as needed. For percentage change, the original value X is
        always the reference point, which is why it sits in the denominator. A positive result means
        an increase; a negative result means a decrease.
      </p>
    </>
  ),
  example: (
    <ExampleCard>
      <p>
        <strong>Scenario:</strong> Your restaurant bill is $150 and you want to leave a 20% tip.
      </p>
      <p className="mt-2">
        <strong>Calculation:</strong> Choose "What is P% of X", enter P = 20 and X = 150.
        The result is (20 ÷ 100) × 150 = <strong>$30</strong>. So a 20% tip on a $150 bill is $30,
        making the total $180.
      </p>
      <p className="mt-2">
        <strong>Reversing it:</strong> If you tipped $30 and want to know what percent that was of
        the $150 bill, switch to "X is what % of Y" with X = 30 and Y = 150 — the answer is
        20% again, confirming the calculation.
      </p>
    </ExampleCard>
  ),
  faqs: [
    {
      q: "What is the difference between percent and percentage?",
      a: "\"Percent\" is used with a specific number (20 percent of the staff), while \"percentage\" is the general concept or a value without a number (a high percentage of users). In everyday maths they are interchangeable — the formulas are exactly the same.",
    },
    {
      q: "How do I calculate percentage increase or decrease?",
      a: "Subtract the old value from the new value, divide by the old (original) value, and multiply by 100. For example, going from 40 to 50 is an increase of (50 − 40) ÷ 40 × 100 = 25%. The Percentage change mode does this automatically and shows negative results for decreases.",
    },
    {
      q: "Can a percentage be more than 100%?",
      a: "Yes. A percentage over 100% simply means the value is more than the whole reference amount. If a product's sales grew 150%, they are two and a half times the original. Only when a percentage describes a part of a fixed whole (like test scores) is it capped at 100%.",
    },
    {
      q: "What is the difference between percentage change and percentage points?",
      a: "Percentage change is relative to the original value, while percentage points are simple arithmetic differences between two percentages. If an interest rate rises from 4% to 6%, it rose by 2 percentage points, but the relative change is (6 − 4) ÷ 4 × 100 = 50%.",
    },
    {
      q: "How do I convert a fraction to a percentage?",
      a: "Divide the top number (numerator) by the bottom number (denominator), then multiply by 100. For example, 3/8 = 0.375 × 100 = 37.5%. You can use the \"X is what % of Y\" mode with X = 3 and Y = 8 to get the same result.",
    },
    {
      q: "Why can't I divide by zero in some calculations?",
      a: "\"X is what percent of Y\" needs Y to be greater than 0, and percentage change needs a non-zero starting value, because dividing by zero is mathematically undefined. If you enter 0 where division would occur, the calculator shows a clear error message instead of a misleading result.",
    },
  ],
};

/* ================================================================== */
/* 2. Age Calculator                                                   */
/* ================================================================== */

export const ageContent: CalcContent = {
  whatIs: (
    <>
      <p>
        Your chronological age is the exact amount of time that has passed since the day you were
        born, measured in years, months and days. While most people know their age in years, the
        precise breakdown matters more often than you might expect: school and sports admission
        cut-offs, visa and job applications, medical dosing, insurance brackets and official forms
        frequently ask for age expressed in years, months <em>and</em> days.
      </p>
      <p>
        Counting age by hand is surprisingly error-prone because months have different lengths
        (28, 29, 30 or 31 days) and leap years add an extra day every four years. This calculator
        uses the standard calendar-borrowing method — the same approach used on official documents —
        to give you an exact answer. As a bonus, it also converts your age into total months, weeks
        and days, and tells you how far away your next birthday is, along with the weekday it falls
        on.
      </p>
    </>
  ),
  howTo: [
    "Enter your date of birth in the first field using the date picker.",
    "Optionally change the \"Age at date\" field — it defaults to today, but you can pick any date (past or future).",
    "Click Calculate to see your exact age in years, months and days.",
    "Scroll through the result card for totals in months, weeks, days, hours and your next-birthday countdown.",
    "Press Reset to clear both dates and start over.",
  ],
  formula: (
    <>
      <FormulaBox caption="Calendar age (borrowing method)">
        Age = Y₂ − Y₁ years, M₂ − M₁ months, D₂ − D₁ days (borrow as needed)
      </FormulaBox>
      <p>
        The calculation subtracts the birth date from the target date component by component. If the
        day difference is negative, we borrow the number of days from the previous month of the
        target date; if the month difference then becomes negative, we borrow 12 months from the
        year. This mirrors how ages are stated on official documents and handles leap years and
        unequal month lengths correctly. Total days are computed as the exact number of 24-hour
        days between the two calendar dates.
      </p>
    </>
  ),
  example: (
    <ExampleCard>
      <p>
        <strong>Scenario:</strong> A student was born on <strong>March 10, 1995</strong>. What is
        their age on <strong>September 14, 2026</strong>?
      </p>
      <p className="mt-2">
        <strong>Calculation:</strong> From March 10, 1995 to March 10, 2026 is 31 full years. From
        March 10 to September 10 is 6 more months, and September 10 to September 14 adds 4 days.
        The exact age is <strong>31 years, 6 months, 4 days</strong> — about 11,500 days young.
      </p>
    </ExampleCard>
  ),
  faqs: [
    {
      q: "How does the calculator handle leap years?",
      a: "Leap years are handled automatically. February 29 is counted as a real day whenever it occurs, and total days are computed from the actual calendar, so ages spanning any leap years are exact.",
    },
    {
      q: "I was born on February 29. When is my birthday counted?",
      a: "In non-leap years there is no February 29, so the calculator treats your birthday as March 1 — the day after February 28. This follows the common legal convention in most countries for leap-day births.",
    },
    {
      q: "Why does my age in months not equal years × 12?",
      a: "It usually does — the calculator shows total whole months including the leftover months beyond your full years. For example, 26 years and 7 months is 319 total months. Small differences you may have seen elsewhere come from approximations that assume every month has 30 days.",
    },
    {
      q: "Can I calculate age at a date in the past or future?",
      a: "Yes. Change the \"Age at date\" field to any date. This is handy for checking age on a specific deadline, such as a school admission cut-off date or a retirement date. The birth date must be on or before the target date.",
    },
    {
      q: "Is the age based on my local time zone?",
      a: "The calculation is purely calendar-based (year, month, day), so time zones do not affect the result. Everyone born on the same calendar date gets the same age in years, months and days.",
    },
    {
      q: "How is the next birthday countdown calculated?",
      a: "The calculator finds the next date that matches your birth month and day, then counts the whole days between today and that date. It also shows which weekday the next birthday falls on, so you can start planning the celebration.",
    },
  ],
};

/* ================================================================== */
/* 3. EMI / Loan Calculator                                            */
/* ================================================================== */

export const emiContent: CalcContent = {
  whatIs: (
    <>
      <p>
        EMI stands for <strong>Equated Monthly Installment</strong> — the fixed amount you pay every
        month towards a loan. Each EMI payment contains two parts: the interest charged on the
        outstanding balance, and a portion that reduces the principal itself. Early in the loan the
        interest share is largest; as the balance shrinks, more of each payment goes towards the
        principal. Home loans, car loans, personal loans and many education loans are all repaid
        through EMIs.
      </p>
      <p>
        Knowing your EMI before you borrow is essential for healthy finances. A common rule of thumb
        is to keep total EMIs below 40% of your monthly income. This calculator uses the standard
        reducing-balance formula that banks use, and shows you the complete picture: the monthly
        installment, the total interest you will pay over the whole tenure, the overall repayment
        amount, and a year-by-year breakdown of principal and interest so you can see exactly how
        the loan unwinds over time.
      </p>
    </>
  ),
  howTo: [
    "Enter the loan amount (principal) you plan to borrow.",
    "Enter the annual interest rate offered by the lender, in percent.",
    "Choose whether the tenure is in years or months, then enter its length.",
    "Optionally pick your currency symbol — it is only for display and does not affect the math.",
    "Click Calculate to see your EMI, total interest, total payment and the yearly breakdown table.",
  ],
  formula: (
    <>
      <FormulaBox caption="Reducing-balance EMI formula">
        EMI = P × r × (1 + r)ⁿ ÷ ((1 + r)ⁿ − 1)
      </FormulaBox>
      <p>
        where <strong>P</strong> is the loan principal, <strong>r</strong> is the monthly interest
        rate (annual rate ÷ 12 ÷ 100) and <strong>n</strong> is the total number of monthly
        payments. For a 0% interest loan the formula simplifies to EMI = P ÷ n. The year-by-year
        table is built with the amortization method: each month, interest equals the current balance
        × r, the remainder of the EMI reduces the principal, and the balance carries forward.
      </p>
    </>
  ),
  example: (
    <ExampleCard>
      <p>
        <strong>Scenario:</strong> You take a <strong>$100,000</strong> home loan at{" "}
        <strong>6% annual interest</strong> for <strong>10 years</strong> (120 months).
      </p>
      <p className="mt-2">
        <strong>Calculation:</strong> r = 6 ÷ 1200 = 0.005. (1.005)¹²⁰ ≈ 1.8194. EMI = 100,000 ×
        0.005 × 1.8194 ÷ 0.8194 ≈ <strong>$1,110.21 per month</strong>. Over 120 payments you
        would repay about $133,225 — roughly $33,225 of that is interest, about a third of what you
        borrowed. Shortening the tenure or negotiating the rate down shaves this dramatically.
      </p>
    </ExampleCard>
  ),
  faqs: [
    {
      q: "What factors affect my EMI the most?",
      a: "Three: the loan amount, the interest rate and the tenure. A longer tenure lowers your monthly EMI but increases total interest paid; a shorter tenure does the opposite. Use the calculator to compare a few tenure options before committing.",
    },
    {
      q: "What is the difference between reducing balance and flat rate?",
      a: "Reducing balance charges interest only on the outstanding principal each month — this calculator and most banks/home loans use this method. Flat rate charges interest on the original full amount for the entire tenure, which makes flat-rate loans noticeably more expensive even at the same advertised rate.",
    },
    {
      q: "Does making prepayments change these results?",
      a: "Prepayments reduce the outstanding balance ahead of schedule, which either lowers your future EMI or shortens the tenure. This calculator shows the standard schedule without prepayments; if you plan to prepay, run scenarios with a shorter tenure to approximate the effect.",
    },
    {
      q: "Why does the total interest feel so large?",
      a: "Interest compounds over time on the money you still owe, so long tenures accumulate a lot of it. For example, stretching a loan from 10 to 20 years can double the total interest even though the EMI looks comfortable. Always compare total repayment cost, not just the monthly payment.",
    },
    {
      q: "What happens if the interest rate is 0%?",
      a: "Then you simply repay the principal evenly: EMI = loan amount ÷ number of months, with zero interest. The calculator handles this special case automatically — no division-by-zero errors, just the correct simple result.",
    },
    {
      q: "Is the EMI fixed for the whole loan?",
      a: "For fixed-rate loans, yes — the EMI stays constant. Floating-rate loans reset when the benchmark rate changes, so your EMI or tenure is adjusted. This calculator assumes a fixed rate for the entire tenure.",
    },
  ],
};

/* ================================================================== */
/* 4. BMI Calculator                                                   */
/* ================================================================== */

export const bmiContent: CalcContent = {
  whatIs: (
    <>
      <p>
        BMI, or <strong>Body Mass Index</strong>, is a quick screening measure that estimates how
        your weight relates to your height. It was developed by Belgian statistician Adolphe Quetelet
        in the 1830s and is used worldwide by the World Health Organization (WHO) to categorise
        adults as underweight, normal weight, overweight or obese. Because it only needs your height
        and weight, it is the simplest first check of whether your weight is in a healthy range.
      </p>
      <p>
        BMI is a screening tool, not a diagnosis. It does not distinguish between muscle and fat, so
        athletes with high muscle mass can score "overweight" while carrying little body fat, and it
        does not measure where fat is stored — waist circumference matters too. Use your BMI as a
        starting point: if it falls outside the normal range, a doctor can add context with other
        measures like body composition, blood pressure and blood work. This calculator also shows
        the healthy weight range for your exact height, so you know the target to aim for.
      </p>
    </>
  ),
  howTo: [
    "Enter your height in feet (whole numbers) and inches — for example, 5 feet and 9 inches.",
    "Enter your weight in pounds (lb).",
    "Click Calculate to see your BMI, WHO weight category and the healthy weight range for your height.",
    "Use Reset to clear the inputs and check another height or weight.",
  ],
  formula: (
    <>
      <FormulaBox caption="This calculator (imperial units)">BMI = 703 × weight (lb) ÷ height² (in²)</FormulaBox>
      <FormulaBox caption="Metric definition of BMI">BMI = weight (kg) ÷ height² (m²)</FormulaBox>
      <FormulaBox caption="WHO adult categories (20+ years)">
        Underweight &lt; 18.5 · Normal 18.5–24.9 · Overweight 25–29.9 · Obese ≥ 30
      </FormulaBox>
      <p>
        The calculator takes your height in feet and inches and your weight in pounds. The factor
        703 converts pounds and inches into the metric definition, so the result matches what a
        doctor's office would compute. The healthy weight range shown with your result is simply
        the weight that would put you at a BMI of 18.5 and 24.9 for your exact height.
      </p>
    </>
  ),
  example: (
    <ExampleCard>
      <p>
        <strong>Scenario:</strong> A person is <strong>5 ft 9 in</strong> tall (69 inches) and
        weighs <strong>160 lb</strong>.
      </p>
      <p className="mt-2">
        <strong>Calculation:</strong> height² = 69 × 69 = 4,761 in². BMI = 703 × 160 ÷ 4,761 =
        112,480 ÷ 4,761 ≈ <strong>23.6</strong> — inside the Normal category (18.5–24.9). For this
        height, the healthy weight range runs from about <strong>125 lb</strong> (BMI 18.5) to
        about <strong>169 lb</strong> (BMI 24.9).
      </p>
    </ExampleCard>
  ),
  faqs: [
    {
      q: "Is BMI accurate for everyone?",
      a: "BMI is a useful population-level screen but has known blind spots. It can overestimate fatness in muscular athletes and underestimate health risk in older adults who have lost muscle. It also does not account for fat distribution. Treat it as a first check, not a full assessment.",
    },
    {
      q: "What is a healthy BMI range?",
      a: "For adults aged 20 and over, the WHO defines the healthy range as 18.5 to 24.9. Below 18.5 is underweight, 25 to 29.9 is overweight, and 30 or above falls into the obesity classes. The same numbers apply to men and women.",
    },
    {
      q: "Can I use this calculator for children or teenagers?",
      a: "No — this tool uses adult categories. For anyone under 20, BMI must be compared against age-and-sex-specific percentile growth charts produced by paediatric organisations, because body composition changes with age through childhood and adolescence.",
    },
    {
      q: "Why does the formula multiply by 703?",
      a: "The 703 factor converts the imperial units into the metric definition of BMI: it scales pounds per square inch into kilograms per square metre. For example, 160 lb at 5 ft 9 in (69 in) gives a BMI of 23.6 — exactly the same as 72.57 kg at 1.7526 m, which is the metric equivalent of the same height and weight.",
    },
    {
      q: "My BMI is slightly over 25. Should I be worried?",
      a: "A single number slightly above the range is rarely a cause for alarm — look at trends over time and other indicators like waist size, activity level and blood markers. If your BMI sits outside the normal band, discuss it with a healthcare professional who can assess your full picture.",
    },
    {
      q: "How can I move my BMI into the healthy range?",
      a: "Sustainable changes win: a modest calorie deficit or surplus depending on your goal, regular strength and cardio exercise, adequate sleep and hydration. Since BMI responds to weight, aim for gradual progress — roughly 1 lb (0.5 kg) per week is a widely recommended safe pace.",
    },
  ],
};

/* ================================================================== */
/* 5. GPA Calculator                                                   */
/* ================================================================== */

export const gpaContent: CalcContent = {
  whatIs: (
    <>
      <p>
        GPA, or <strong>Grade Point Average</strong>, summarises your academic performance into a
        single number, most commonly on the American 4.0 scale where an A equals 4.0 and an F equals
        0. Rather than a plain average of your grades, GPA is <em>credit-weighted</em>: a 4-credit
        course influences your GPA more than a 2-credit seminar, reflecting the actual workload of
        your transcript. Universities, scholarship committees and many employers rely on it as a
        quick, standardised measure of academic standing.
      </p>
      <p>
        This calculator implements the standard unweighted 4.0 scale with plus/minus grades, so you
        can enter each course with its credit hours and letter grade and get an accurate semester
        GPA instantly. It also shows the total quality points you earned — the raw material of the
        GPA — so you can verify the result by hand if you want. Add as many course rows as you need,
        and remove the ones you don't.
      </p>
    </>
  ),
  howTo: [
    "Enter each course name (optional) to keep track of which row is which.",
    "Type the credit hours for the course — typically 1 to 6.",
    "Select the letter grade you received (or expect) from the dropdown.",
    "Use \"Add course\" for more rows, or the ✕ button to remove a row.",
    "Click Calculate to see your GPA, total credits and total quality points.",
  ],
  formula: (
    <>
      <FormulaBox caption="Credit-weighted GPA">
        GPA = Σ (grade points × credits) ÷ Σ credits
      </FormulaBox>
      <FormulaBox caption="Standard 4.0 scale">
        A 4.0 · A− 3.7 · B+ 3.3 · B 3.0 · B− 2.7 · C+ 2.3 · C 2.0 · C− 1.7 · D+ 1.3 · D 1.0 · F 0.0
      </FormulaBox>
      <p>
        Each course contributes its <em>quality points</em> — the grade point value multiplied by
        the course credits. Dividing total quality points by total credit hours produces your GPA.
        Because the weighting is by credits, the result is a true weighted mean, not a simple
        average of letter grades.
      </p>
    </>
  ),
  example: (
    <ExampleCard>
      <p>
        <strong>Scenario:</strong> Four courses this semester — Mathematics (4 cr, A), Biology
        (4 cr, B), History (3 cr, B+) and English (3 cr, A−).
      </p>
      <p className="mt-2">
        <strong>Calculation:</strong> quality points = (4.0×4) + (3.0×4) + (3.3×3) + (3.7×3) =
        16 + 12 + 9.9 + 11.1 = 49.0. Total credits = 14. GPA = 49.0 ÷ 14 ={" "}
        <strong>3.50</strong> — a solid A−/B+ semester.
      </p>
    </ExampleCard>
  ),
  faqs: [
    {
      q: "What is the difference between GPA and CGPA?",
      a: "GPA usually describes a single semester or term, while CGPA (cumulative GPA) aggregates all semesters of your programme. Calculate each semester's GPA here, then use the CGPA Calculator to combine them weighted by credits.",
    },
    {
      q: "How do pass/fail or audit courses affect GPA?",
      a: "Courses graded pass/fail, satisfactory/unsatisfactory, or audited typically carry no grade points and are excluded from the GPA calculation. Leave them out of the calculator; they still count towards total credits earned, but not towards GPA.",
    },
    {
      q: "Do all schools use the same 4.0 scale?",
      a: "The table used here (A = 4.0, A− = 3.7, B+ = 3.3, and so on) is the most common unweighted US scale, but some institutions tweak the values — a few give A+ 4.3, others round A− to 3.67 or skip minus grades entirely. Check your school's handbook and adjust your expectations accordingly.",
    },
    {
      q: "What is a weighted GPA?",
      a: "Weighted GPAs reward harder classes: AP, IB or honours courses often add 0.5 or 1.0 to the grade point, allowing GPAs above 4.0. This calculator computes the standard unweighted GPA; if you need weighted, add the bonus manually by choosing the next-higher grade value conceptually or ask your school for its policy.",
    },
    {
      q: "How much can one course change my GPA?",
      a: "It depends on its credits and how far the grade is from your current average. A failing grade in a 4-credit course hurts roughly twice as much as the same grade in a 2-credit course. Try adding a hypothetical course with an expected grade to forecast the impact before results are final.",
    },
    {
      q: "Does GPA matter after graduation?",
      a: "For further study (master's, PhD, law, medical school) and many graduate recruitment programmes, yes — GPA is a screening criterion. After a few years of work experience, employers tend to weigh projects and experience more heavily, but a strong GPA never hurts.",
    },
  ],
};
