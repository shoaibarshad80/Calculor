import * as React from "react";
import type { CalcContent } from "@/lib/calc-content-a";
import { ExampleCard, FormulaBox } from "@/components/calc-ui";

/* ================================================================== */
/* 6. CGPA Calculator                                                  */
/* ================================================================== */

export const cgpaContent: CalcContent = {
  whatIs: (
    <>
      <p>
        CGPA stands for <strong>Cumulative Grade Point Average</strong> — your overall academic
        average across every semester of your programme, weighted by the credit hours of each
        semester. Where a single semester produces a GPA (or SGPA), the CGPA is the long-run
        aggregate that appears on final transcripts and is quoted in job and graduate-school
        applications. It smooths out one-off strong or weak semesters and reflects your consistent
        performance over time.
      </p>
      <p>
        Because different countries and universities use different scales — the 4.0 scale common in
        the United States or the 10-point scale used across India and much of Asia — this calculator
        supports both. Enter each semester's GPA and total credits, and it computes your credit-
        weighted CGPA. For the 10-point scale it also shows the widely used percentage equivalent
        (CGPA × 9.5), and for the 4.0 scale an approximate percentage, with clear notes that exact
        conversion rules vary by institution.
      </p>
    </>
  ),
  howTo: [
    "Choose your scale: 4.0 or 10.0 — the GPA limits adapt automatically.",
    "For each semester, enter a name (optional), the semester GPA, and the total credits earned.",
    "Use \"Add semester\" for more rows or the ✕ button to remove one.",
    "Click Calculate to see your CGPA, total credits and percentage equivalent.",
    "Press Reset to clear everything and try another scenario.",
  ],
  formula: (
    <>
      <FormulaBox caption="Credit-weighted CGPA">
        CGPA = Σ (semester GPA × semester credits) ÷ Σ credits
      </FormulaBox>
      <FormulaBox caption="Percentage equivalents (approximate)">
        10-point scale: % ≈ CGPA × 9.5 · 4.0 scale: % ≈ (CGPA ÷ 4) × 100
      </FormulaBox>
      <p>
        Just like a single-semester GPA, the CGPA is a weighted mean — semesters carrying more
        credits move the average more. The ×9.5 multiplier is the conversion used by the CBSE
        board in India; many universities publish their own conversion tables, so treat the
        percentage as a good estimate rather than an official figure.
      </p>
    </>
  ),
  example: (
    <ExampleCard>
      <p>
        <strong>Scenario (10-point scale):</strong> Semester 1 — GPA 8.5, 22 credits. Semester 2 —
        GPA 9.0, 24 credits. Semester 3 — GPA 8.8, 22 credits.
      </p>
      <p className="mt-2">
        <strong>Calculation:</strong> weighted points = (8.5×22) + (9.0×24) + (8.8×22) = 187 + 216 +
        193.6 = 596.6. Total credits = 68. CGPA = 596.6 ÷ 68 ≈ <strong>8.77</strong>, which is
        roughly <strong>83.3%</strong> using the ×9.5 conversion.
      </p>
    </ExampleCard>
  ),
  faqs: [
    {
      q: "What is the difference between GPA, SGPA and CGPA?",
      a: "GPA and SGPA (semester GPA) measure one semester, while CGPA aggregates all semesters completed so far. Think of GPA as a snapshot and CGPA as the whole film: your CGPA moves more slowly because each new semester is only a fraction of the total credits.",
    },
    {
      q: "How do I convert CGPA to percentage?",
      a: "On the 10-point scale, the common convention (used by CBSE and many Indian universities) is percentage = CGPA × 9.5. On the 4.0 scale, an approximate conversion is (CGPA ÷ 4) × 100. Because institutions publish different official tables, always check your university's conversion rule for official documents.",
    },
    {
      q: "What counts as a good CGPA?",
      a: "It depends on the scale and context. On the 10-point scale, 7.5+ is generally considered strong and 8.5+ is excellent for competitive programmes. On the 4.0 scale, 3.0+ is solid and 3.5+ is competitive for graduate admissions. Scholarships and placements may set their own cut-offs.",
    },
    {
      q: "Do failed semesters lower the CGPA?",
      a: "Yes — a failed semester contributes its earned grade points (often 0 for failed courses) and its credits to the cumulative formula, dragging the average down. Many universities allow grade improvement or re-examinations that replace the old result; recalculate after any such update.",
    },
    {
      q: "Why is my CGPA credit-weighted rather than a simple average?",
      a: "A simple average would treat a 30-credit semester the same as an 18-credit one, which misrepresents your work. Weighting by credits gives each semester influence proportional to how many courses it contained — the same fairness rule used inside single-semester GPA calculations.",
    },
    {
      q: "Can I forecast how this semester will change my CGPA?",
      a: "Absolutely — add a new row with your current-semester GPA estimate and its credits, then recalculate. Trying a few grade scenarios is a great motivator before exams, and it tells you exactly what you need to hit a target CGPA.",
    },
  ],
};

/* ================================================================== */
/* 7. Compound Interest Calculator                                     */
/* ================================================================== */

export const compoundInterestContent: CalcContent = {
  whatIs: (
    <>
      <p>
        Compound interest is interest that earns interest. Unlike simple interest, which is paid
        only on your original deposit, compounding adds each period's interest to the balance, so
        future interest is calculated on a growing amount. Over long periods this snowball effect is
        astonishingly powerful — it is the engine behind retirement funds, reinvested dividends and
        long-term savings plans, and it works even at modest interest rates.
      </p>
      <p>
        Three levers control the outcome: the <strong>rate</strong>, the <strong>time</strong>, and
        the <strong>compounding frequency</strong> (annually, quarterly, monthly or daily). This
        calculator handles all of them, plus an optional regular monthly contribution — the single
        most effective habit for accelerating growth. You get the future value, the interest earned,
        and a year-by-year growth table so you can watch the curve steepen as compounding kicks in.
      </p>
    </>
  ),
  howTo: [
    "Enter the principal — the starting amount you deposit or invest.",
    "Enter the annual interest rate as a percent (for example, 8 for 8%).",
    "Enter the investment time in years — fractions like 7.5 are allowed.",
    "Choose the compounding frequency: annually, semiannually, quarterly, monthly, weekly or daily.",
    "Optionally add a monthly contribution to simulate regular deposits, then click Calculate.",
  ],
  formula: (
    <>
      <FormulaBox caption="Compound interest (lump sum)">
        A = P × (1 + r/n)<sup>n·t</sup>
      </FormulaBox>
      <FormulaBox caption="Monthly contributions (end of month)">
        FV = P × (1 + r/n)<sup>n·t</sup> + m × ((1 + i)ᴺ − 1) ÷ i, where i = (1 + r/n)<sup>n/12</sup> − 1
      </FormulaBox>
      <p>
        Here <strong>P</strong> is the principal, <strong>r</strong> the annual rate (as a decimal),
        <strong> n</strong> the compounding periods per year, <strong>t</strong> the time in years,
        <strong> m</strong> the monthly contribution and <strong>N</strong> the total number of
        months. Contributions are converted to the equivalent effective monthly rate i, so results
        stay mathematically exact whatever compounding frequency you choose. Interest earned is
        simply A minus everything you put in.
      </p>
    </>
  ),
  example: (
    <ExampleCard>
      <p>
        <strong>Scenario:</strong> You invest <strong>$5,000</strong> at <strong>8% per year</strong>,
        compounded monthly, for <strong>10 years</strong> — no extra contributions.
      </p>
      <p className="mt-2">
        <strong>Calculation:</strong> A = 5,000 × (1 + 0.08/12)¹²⁰ = 5,000 × (1.006667)¹²⁰ ≈ 5,000 ×
        2.2196 ≈ <strong>$11,098</strong>. Your money more than doubles, and $6,098 of the final
        value is interest earned purely by compounding. Add $100 per month and the final value
        climbs to about <strong>$23,503</strong> — contributions of $12,000 plus $6,405 in extra
        interest.
      </p>
    </ExampleCard>
  ),
  faqs: [
    {
      q: "What is the difference between simple and compound interest?",
      a: "Simple interest is calculated only on the original principal every period, so growth is linear. Compound interest is calculated on the principal plus all accumulated interest, so growth is exponential. At 10% for 10 years, $1,000 grows to $2,000 with simple interest but about $2,594 compounded annually.",
    },
    {
      q: "Does compounding frequency really matter?",
      a: "Yes, though its impact shrinks at high frequencies. At 8% for 10 years, $5,000 grows to about $11,040 compounded annually, $11,098 monthly, and $11,105 daily. The more often interest is added, the sooner interest starts earning interest. Always compare using the same nominal rate.",
    },
    {
      q: "What is the Rule of 72?",
      a: "It's a quick mental-math shortcut: divide 72 by the annual interest rate to estimate how many years it takes money to double. At 8%, 72 ÷ 8 = 9 years. At 12%, about 6 years. It's approximate, but remarkably accurate for rates between 4% and 12%.",
    },
    {
      q: "When are monthly contributions added — start or end of month?",
      a: "This calculator assumes contributions are deposited at the end of each month (an ordinary annuity), which is the standard convention. If you deposit at the start of each month (annuity due), each payment earns one extra month of interest, so real-world results will be slightly higher.",
    },
    {
      q: "Is the interest rate fixed for the whole period?",
      a: "The calculation assumes a constant rate, which is ideal for fixed deposits and bonds. Real investments like index funds fluctuate year to year — the result then represents an average-return scenario. Run the calculation at a conservative rate to see a lower-bound estimate.",
    },
    {
      q: "How does inflation affect these numbers?",
      a: "The calculator shows nominal (money-of-the-day) values. Inflation reduces purchasing power over time: at 3% inflation, $11,098 in ten years buys roughly what $8,250 does today. Compare your interest rate with inflation to understand real growth, and remember this tool excludes taxes on interest.",
    },
  ],
};

/* ================================================================== */
/* 8. Discount Calculator                                              */
/* ================================================================== */

export const discountContent: CalcContent = {
  whatIs: (
    <>
      <p>
        A discount reduces the original price of a product, usually expressed as a percentage off —
        "25% off" means the seller subtracts a quarter of the original price. Discounts drive most
        retail sales events: seasonal sales, coupon codes, student offers and bulk-purchase deals
        all rely on percentage pricing. Understanding exactly how much you save — and what the final
        price will be at checkout — helps you judge whether a deal is genuinely good.
      </p>
      <p>
        This calculator works in two directions. In <strong>percent-off mode</strong>, enter the
        original price and the discount percentage to get the amount saved and the final price. In{" "}
        <strong>amount-off mode</strong>, enter the original price and the actual discount amount
        (say, a $30 coupon) to discover the effective percentage you're saving — perfect for
        comparing coupons against percentage offers on the same product.
      </p>
    </>
  ),
  howTo: [
    "Choose the mode: \"Percent off\" (you know the discount %) or \"Amount off\" (you know the money saved).",
    "Enter the original price of the item.",
    "Enter the discount percentage or the discount amount, depending on the mode.",
    "Click Calculate to see the amount saved, the final price, and the effective discount rate.",
    "Use Reset to clear the fields and compare another offer.",
  ],
  formula: (
    <>
      <FormulaBox caption="Percent-off mode">
        Saved = Price × d ÷ 100 · Final = Price − Saved
      </FormulaBox>
      <FormulaBox caption="Amount-off mode">
        Final = Price − Amount · Effective % = (Amount ÷ Price) × 100
      </FormulaBox>
      <p>
        Both modes are simple proportional reasoning. The effective percentage is the useful
        cross-check: a flat $25 coupon on a $100 item is 25% off, but on a $400 item it is only
        6.25% — the same coupon, very different value. Always compare offers using percentages of
        the same original price.
      </p>
    </>
  ),
  example: (
    <ExampleCard>
      <p>
        <strong>Scenario:</strong> Shoes priced at <strong>$120</strong> are on sale at{" "}
        <strong>30% off</strong>.
      </p>
      <p className="mt-2">
        <strong>Calculation:</strong> Saved = 120 × 30 ÷ 100 = <strong>$36</strong>. Final price =
        120 − 36 = <strong>$84</strong>. If the store also allows a $10 coupon at checkout, the
        effective total discount becomes 46 ÷ 120 ≈ 38.3% — worth knowing before you buy.
      </p>
    </ExampleCard>
  ),
  faqs: [
    {
      q: "How do I calculate stacked discounts (e.g., 20% + 10% off)?",
      a: "Apply them one at a time to the running price, not as a sum. A $100 item with 20% off becomes $80; a further 10% off makes it $72. Total saving is 28%, not 30%, because the second discount applies to the already-reduced price. Chain them by multiplying the remaining fractions: 100 × 0.8 × 0.9 = 72.",
    },
    {
      q: "Is a bigger percentage always the better deal?",
      a: "Not necessarily. 30% off a $200 item saves $60, but $50 off a $120 item saves $50 and leaves you paying $70 versus $140. If you need only one item, compare the absolute final price and the value to you — sometimes a smaller percentage on a cheaper base wins.",
    },
    {
      q: "Does tax apply before or after the discount?",
      a: "In most regions, sales tax or VAT is calculated on the discounted price you actually pay, so discounts indirectly reduce your tax too. A few jurisdictions tax the original price regardless. This calculator works pre-tax; add your local tax to the final price if you want the checkout total.",
    },
    {
      q: "How much is \"buy one, get one free\" worth in percent?",
      a: "When both items cost the same, BOGO equals 50% off the total for two items — you get two products for the price of one. \"Buy one, get one 50% off\" equals 25% off the total. Compare these against straightforward percentage discounts to see which is genuinely better.",
    },
    {
      q: "What does \"up to 70% off\" mean?",
      a: "\"Up to\" signals that the maximum discount applies to only a subset of items — many products will carry much smaller discounts. Check the actual percentage on the specific item you want (that's what this calculator is for) instead of anchoring on the headline number.",
    },
    {
      q: "How do I find the original price from a sale price?",
      a: "Divide the sale price by (1 − discount fraction). If an item sold at $84 after 30% off, the original was 84 ÷ 0.70 = $120. This is handy for verifying that a \"sale\" is really a discount from the genuine previous price.",
    },
  ],
};

/* ================================================================== */
/* 9. Salary Calculator                                                */
/* ================================================================== */

export const salaryContent: CalcContent = {
  whatIs: (
    <>
      <p>
        The gap between your gross salary (the headline number in your offer letter) and your net
        take-home pay (what actually lands in your bank account) is made up of deductions: income
        tax, social security or insurance contributions, retirement fund contributions and other
        statutory or voluntary deductions. Understanding this gap is the first step of realistic
        budgeting — rent, savings plans and lifestyle choices should be based on net pay, never on
        the gross figure.
      </p>
      <p>
        This calculator converts a gross salary (annual or monthly) into a clear pay breakdown.
        Enter your own deduction percentages — tax, insurance, retirement and anything else — and it
        shows each deduction's annual and monthly amounts, your total deductions, and the net salary
        per year, month and week. An optional working-hours input also estimates your effective
        hourly rate, useful for freelancers comparing contract rates against a salaried offer.
      </p>
    </>
  ),
  howTo: [
    "Enter your gross salary amount.",
    "Choose whether that amount is per year or per month.",
    "Fill in your deduction rates as percentages: income tax, social insurance, retirement fund, and any other deductions.",
    "Optionally enter your working hours per week to estimate your hourly rate.",
    "Click Calculate to see the full breakdown — deductions, net pay and take-home percentage.",
  ],
  formula: (
    <>
      <FormulaBox caption="Deductions and net pay">
        Net = Gross − (Gross × t% + Gross × i% + Gross × p% + Gross × o%)
      </FormulaBox>
      <FormulaBox caption="Conversions">
        Monthly = Annual ÷ 12 · Weekly ≈ Annual ÷ 52 · Hourly ≈ Net Annual ÷ (hours × 52)
      </FormulaBox>
      <p>
        Each deduction is a straight percentage of gross pay, which matches how flat-rate
        contributions (pension percentages, insurance premiums) work. The take-home percentage is
        net ÷ gross × 100. Keep the sum of all deduction percentages at or below 100 — the
        calculator will warn you if the deductions exceed your entire salary.
      </p>
    </>
  ),
  example: (
    <ExampleCard>
      <p>
        <strong>Scenario:</strong> A job offer pays <strong>$72,000 per year</strong> gross. Income
        tax is 18%, social insurance 4% and retirement contribution 6%.
      </p>
      <p className="mt-2">
        <strong>Calculation:</strong> total deductions = 18% + 4% + 6% = 28% of 72,000 ={" "}
        <strong>$20,160</strong>. Net annual pay = 72,000 − 20,160 = <strong>$51,840</strong>, which
        is <strong>$4,320 per month</strong> — a take-home rate of 72%. At 40 hours per week, that's
        roughly $24.92 net per hour.
      </p>
    </ExampleCard>
  ),
  faqs: [
    {
      q: "What is the difference between gross pay, net pay and CTC?",
      a: "Gross pay is your salary before deductions. Net pay (take-home) is what remains after tax and contributions. CTC (cost to company) is broader still — it can include benefits, bonuses and employer contributions that never reach your pocket. Always budget from net pay.",
    },
    {
      q: "My country uses progressive tax brackets. Does that work here?",
      a: "Progressive taxes charge different rates to different income slices, so your effective tax rate is usually well below your top bracket's rate. Find your effective rate (total tax ÷ taxable income) from a payslip or tax calculator, enter it here, and the results match your real situation.",
    },
    {
      q: "Are retirement contributions pre-tax or post-tax?",
      a: "It depends on your plan and country: many retirement schemes (like a 401(k) or EPF) are deducted before income tax is computed, while others are post-tax. This calculator applies percentages to gross pay for simplicity — if your scheme is pre-tax, entering the tax rate that applies after deductions gives a closer estimate.",
    },
    {
      q: "Can I compare a monthly salary with an hourly wage?",
      a: "Yes. Convert the salaried offer to hourly using the optional hours field, or annualise the hourly rate: hourly × hours per week × 52. Remember salaried roles usually include paid leave, while contractors must fund their own insurance, retirement and unpaid time off.",
    },
    {
      q: "Do bonuses and overtime change the take-home percentage?",
      a: "They can. Bonuses are often taxed at supplementary (sometimes flat) rates, and overtime may push part of your income into a higher bracket, so extra earnings frequently arrive at a lower net percentage than your regular salary. Add them to gross with an adjusted tax rate for a better estimate.",
    },
    {
      q: "Why did my take-home percentage change mid-year?",
      a: "Common reasons: progressive brackets reclaiming more tax as cumulative income rises, social-insurance contributions that stop or cap at an annual ceiling, new benefit elections, or a mid-year raise. Recheck with updated percentages whenever a change occurs rather than assuming last month's net pay.",
    },
  ],
};

/* ================================================================== */
/* 10. Date Difference Calculator                                      */
/* ================================================================== */

export const dateDifferenceContent: CalcContent = {
  whatIs: (
    <>
      <p>
        How many days until the deadline? How long has the contract been running? How many working
        days does the project span? Date arithmetic looks easy until months of different lengths,
        leap years and weekends enter the picture. This calculator answers all of these questions
        precisely, giving you the gap between two dates in years, months and days — plus totals in
        weeks, weekdays and weekend days.
      </p>
      <p>
        It's useful for event planning, project management, probation periods, rental agreements,
        visa durations, pregnancy milestones, warranty windows and countdowns to anything you care
        about. The calendar difference follows the same human convention used for age ("2 months and
        14 days", not just a raw day count), while the business-day count follows the standard
        Monday-to-Friday convention — public holidays are not excluded, since those vary by country.
      </p>
    </>
  ),
  howTo: [
    "Pick the start date in the first field.",
    "Pick the end date in the second field — if it's earlier than the start, the calculator swaps them automatically and tells you.",
    "Click Calculate to see the difference in years, months and days.",
    "Read further for total days, weeks and remaining days, and the weekday/weekend split.",
    "Use Reset to clear both dates and run another comparison.",
  ],
  formula: (
    <>
      <FormulaBox caption="Calendar difference (borrowing method)">
        Diff = Y₂ − Y₁ years, M₂ − M₁ months, D₂ − D₁ days (borrow as needed)
      </FormulaBox>
      <FormulaBox caption="Totals">
        Total days = exact 24-hour days between dates · Weeks = total days ÷ 7 · Business days = elapsed days − weekend days
      </FormulaBox>
      <p>
        The calendar difference borrows days from the previous month when the end day is smaller
        than the start day, exactly like age arithmetic. The business-day count walks through each
        elapsed day and counts Mondays through Fridays. Note the convention: the difference counts
        full days elapsed after the start date — January 1 to January 2 is 1 day.
      </p>
    </>
  ),
  example: (
    <ExampleCard>
      <p>
        <strong>Scenario:</strong> A project starts on <strong>January 1, 2026</strong> and must
        finish by <strong>March 15, 2026</strong>.
      </p>
      <p className="mt-2">
        <strong>Calculation:</strong> January 1 → March 1 is 31 + 28 = 59 days (2026 is not a leap
        year), and March 1 → March 15 adds 14 more, for a total of <strong>73 days</strong> — that's
        2 months and 14 days, about 10 weeks and 3 days. Of the 73 elapsed days, 52 are weekdays
        and 21 fall on weekends, giving the team 52 working days.
      </p>
    </ExampleCard>
  ),
  faqs: [
    {
      q: "Is the day count inclusive of both start and end dates?",
      a: "The difference counts days elapsed after the start date, so January 1 → January 2 is 1 day. If you want to include both endpoints (for example, counting how many nights you'll be away plus the arrival day), add 1 to the total days figure.",
    },
    {
      q: "How are business days counted?",
      a: "Business days are Mondays through Fridays among the elapsed days. Public holidays are not excluded because they differ by country and year — subtract your local holidays from the weekday count for a precise working-day figure.",
    },
    {
      q: "Does the calculator handle leap years?",
      a: "Yes. February 29 is counted as a real day whenever it falls inside the range, and month lengths are always taken from the actual calendar, so results spanning any years are exact.",
    },
    {
      q: "What if I enter the end date before the start date?",
      a: "The calculator automatically swaps the two dates so the difference is always positive, and it displays a small note telling you it did so. The duration between two dates is the same in either direction.",
    },
    {
      q: "Why is the months-and-days figure not just total days ÷ 30?",
      a: "Months range from 28 to 31 days, so a fixed 30-day month is only an approximation. The calculator uses real calendar months with the borrowing method, which matches how people count time in everyday language and on official documents.",
    },
    {
      q: "How far in the future can I calculate?",
      a: "Dates between the years 1000 and 9999 are supported, which covers every practical need from historical dates to long-term financial planning. The weekday counts loop over the actual days, remaining fast even across decades.",
    },
  ],
};

/* ================================================================== */
/* 11. Grade Calculator                                                */
/* ================================================================== */

export const gradeContent: CalcContent = {
  whatIs: (
    <>
      <p>
        A weighted grade combines all the pieces of a course — homework, quizzes, midterms, projects
        and the final exam — into one overall grade, where every piece counts for a different share
        of the total. A common setup gives the final exam 40% of the grade, the midterm 30%, and
        homework 30%, but every syllabus is different. The weights always add up to 100% of your
        final mark.
      </p>
      <p>
        A plain average would treat a 5% quiz and a 40% final as equally important, which is why
        weighted grades matter. This calculator multiplies each item&apos;s score by its weight,
        adds the results, and divides by the weight you have entered so far — so you can check your
        standing mid-semester as easily as at the end. It also estimates the familiar letter grade
        for your percentage, and tells you how much weight is still uncounted.
      </p>
    </>
  ),
  howTo: [
    "Name each item (optional) — midterm, homework, lab, final exam, and so on.",
    "Enter the score you achieved for the item as a percentage.",
    "Enter the item's weight in the same units your syllabus uses (they should total 100%).",
    "Use \"Add item\" for more rows or the ✕ button to remove one.",
    "Click Calculate to see your weighted final grade, the letter-grade estimate and any uncounted weight.",
  ],
  formula: (
    <>
      <FormulaBox caption="Weighted grade">
        Final grade = Σ (score × weight) ÷ Σ weight
      </FormulaBox>
      <p>
        Each item contributes its score multiplied by the share of the course it is worth. Dividing
        by the total weight entered makes the result correct even when you have only completed part
        of the course — for example, after the midterm in a course where the final (40%) is still
        ahead of you. If all weights sum to 100%, the result is your definitive final grade.
      </p>
    </>
  ),
  example: (
    <ExampleCard>
      <p>
        <strong>Scenario:</strong> Your syllabus says homework is 30% of the grade, the midterm 30%
        and the final 40%. So far you scored 92% on homework and 85% on the midterm.
      </p>
      <p className="mt-2">
        <strong>Calculation:</strong> (92 × 30 + 85 × 30) ÷ 60 = (2760 + 2550) ÷ 60 ={" "}
        <strong>88.5%</strong> — a B+ standing with 40% of the grade still to play for. Scoring 90%
        on the final would lift the course to (2760 + 2550 + 90 × 40) ÷ 100 ={" "}
        <strong>89.1%</strong>.
      </p>
    </ExampleCard>
  ),
  faqs: [
    {
      q: "What if my weights don't add up to 100%?",
      a: "The calculator divides by the weight you have actually entered, so a partial semester shows your average over completed work only. The result panel also shows how much weight is still uncounted so you can double-check your syllabus.",
    },
    {
      q: "How is this different from a GPA calculator?",
      a: "A grade calculator works inside one course and produces a percentage, while a GPA calculator works across courses and credit hours to produce your semester average on a 4.0 (or 10-point) scale. Use this tool per course, then enter your course grades with their credits into the GPA Calculator.",
    },
    {
      q: "Can I use points instead of percentages?",
      a: "Yes — if your syllabus uses raw points (e.g. 180 out of 200), enter the score as a percentage first (180 ÷ 200 = 90%) and the weight from the syllabus. The weighted math works identically.",
    },
    {
      q: "How do I calculate the score I need on the final?",
      a: "Add all your completed items, note your weighted grade so far and the weight already counted. The grade you need equals (target × 100 − current points) ÷ remaining weight. For example, needing 90% overall with 88.5% over 60% of the course means (9000 − 5310) ÷ 40 ≈ 92.3% on the final.",
    },
    {
      q: "My syllabus drops the lowest quiz. How do I handle that?",
      a: "Simply leave out the dropped quiz — don't enter it with a weight of zero, just omit the row entirely. The remaining items and weights should then match your syllabus's stated scheme.",
    },
    {
      q: "Are letter grades the same everywhere?",
      a: "No. This calculator uses the common US bands (A ≥ 90, B ≥ 80, C ≥ 70, D ≥ 60, F below), but institutions publish their own tables — some use plus/minus grades with narrower bands. Treat the letter shown here as an estimate based on your percentage.",
    },
  ],
};
