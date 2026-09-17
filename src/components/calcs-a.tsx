"use client";

import * as React from "react";
import {
  ActionButtons,
  CalcFormCard,
  CalcInputs,
  DateInput,
  Field,
  ModePills,
  NumInput,
  ResultMain,
  ResultNote,
  ResultPanel,
  ResultRows,
  SelectInput,
} from "@/components/calc-ui";
import {
  CURRENCIES,
  calcEmi,
  daysBetween,
  fmtMoney,
  fmtNum,
  nextBirthday,
  parseISODate,
  parseNum,
  toISODate,
  ymdDiff,
} from "@/lib/calc-helpers";

/* ================================================================== */
/* Percentage Calculator                                               */
/* ================================================================== */

export function PercentageCalc() {
  const [mode, setMode] = React.useState("of");
  const [a, setA] = React.useState("");
  const [b, setB] = React.useState("");
  const [errors, setErrors] = React.useState<Record<string, string>>({});
  const [res, setRes] = React.useState<{ main: string; sub: string; rows: { label: string; value: string }[] } | null>(null);

  const labels =
    mode === "of"
      ? { l1: "Percentage (P)", p1: "e.g. 25", s1: "%", h1: "The percent to apply — e.g. 25 for 25%.", l2: "Of value (X)", p2: "e.g. 200", s2: "", h2: "The total amount the percentage applies to." }
      : mode === "iswhat"
        ? { l1: "Value (X)", p1: "e.g. 50", s1: "", h1: "The part you want to convert to a percentage.", l2: "Total value (Y)", p2: "e.g. 200", s2: "", h2: "The whole amount that X belongs to." }
        : { l1: "Starting value (X)", p1: "e.g. 80", s1: "", h1: "The value before the change.", l2: "New value (Y)", p2: "e.g. 100", s2: "", h2: "The value after the change." };

  const handleCalc = () => {
    const errs: Record<string, string> = {};
    const v1 = parseNum(a);
    const v2 = parseNum(b);
    if (v1 === null) errs.a = "Please enter a number.";
    if (v2 === null) errs.b = "Please enter a number.";
    if (mode === "iswhat" && v2 === 0) errs.b = "The total (Y) cannot be 0 — division by zero.";
    if (mode === "change" && v1 === 0) errs.a = "The starting value cannot be 0 — division by zero.";
    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      setRes(null);
      return;
    }

    if (mode === "of") {
      const r = (v1! / 100) * v2!;
      setRes({
        main: `${fmtNum(r, 4)}`,
        sub: `${fmtNum(v1!, 4)}% of ${fmtNum(v2!, 4)}`,
        rows: [
          { label: "Formula used", value: "(P ÷ 100) × X" },
          { label: "As a fraction", value: `${fmtNum(r / (v2! || 1), 4)} of the whole` },
        ],
      });
    } else if (mode === "iswhat") {
      const r = (v1! / v2!) * 100;
      setRes({
        main: `${fmtNum(r, 4)}%`,
        sub: `${fmtNum(v1!, 4)} out of ${fmtNum(v2!, 4)}`,
        rows: [
          { label: "Formula used", value: "(X ÷ Y) × 100" },
          { label: "As a decimal fraction", value: fmtNum(v1! / v2!, 4) },
        ],
      });
    } else {
      const r = ((v2! - v1!) / v1!) * 100;
      setRes({
        main: `${r > 0 ? "+" : ""}${fmtNum(r, 4)}%`,
        sub: r > 0 ? "An increase from X to Y" : r < 0 ? "A decrease from X to Y" : "No change",
        rows: [
          { label: "Formula used", value: "((Y − X) ÷ X) × 100" },
          { label: "Absolute change", value: fmtNum(v2! - v1!, 4) },
        ],
      });
    }
  };

  const reset = () => {
    setA("");
    setB("");
    setErrors({});
    setRes(null);
  };

  return (
    <CalcFormCard>
      <CalcInputs onCalc={handleCalc}>
        <ModePills
          legend="Calculation type"
          name="mode"
          value={mode}
          onChange={(v) => {
            setMode(v);
            setErrors({});
            setRes(null);
          }}
          options={[
            { value: "of", label: "What is P% of X?" },
            { value: "iswhat", label: "X is what % of Y?" },
            { value: "change", label: "% change X → Y" },
          ]}
        />
        <Field label={labels.l1} htmlFor="pct-a" error={errors.a} hint={labels.h1}>
          <NumInput id="pct-a" value={a} onChange={(v) => { setA(v); setErrors((e) => ({ ...e, a: "" })); }} placeholder={labels.p1} suffix={labels.s1} invalid={!!errors.a} describedBy="pct-a-error" />
        </Field>
        <Field label={labels.l2} htmlFor="pct-b" error={errors.b} hint={labels.h2}>
          <NumInput id="pct-b" value={b} onChange={(v) => { setB(v); setErrors((e) => ({ ...e, b: "" })); }} placeholder={labels.p2} suffix={labels.s2} invalid={!!errors.b} describedBy="pct-b-error" />
        </Field>
        <ActionButtons onReset={reset} />
      </CalcInputs>
      <ResultPanel emptyHint="Enter two values and press Calculate to see your percentage result.">
        {res && (
          <>
            <ResultMain label="Result" value={res.main} sub={res.sub} />
            <ResultRows rows={res.rows} />
            {mode === "change" && <ResultNote>Percentage change uses the starting value X as the reference point. Positive means growth, negative means decline.</ResultNote>}
          </>
        )}
      </ResultPanel>
    </CalcFormCard>
  );
}

/* ================================================================== */
/* Age Calculator                                                      */
/* ================================================================== */

export function AgeCalc() {
  const [dob, setDob] = React.useState("");
  const [asOf, setAsOf] = React.useState("");
  const [errors, setErrors] = React.useState<Record<string, string>>({});
  const [res, setRes] = React.useState<{
    main: string;
    born: string;
    rows: { label: string; value: string }[];
    nextBd: string;
    note: string;
  } | null>(null);

  React.useEffect(() => {
    setAsOf((cur) => cur || toISODate(new Date()));
  }, []);

  const handleCalc = () => {
    const errs: Record<string, string> = {};
    const d1 = parseISODate(dob);
    const d2 = parseISODate(asOf);
    if (!d1) errs.dob = "Please select a valid date of birth.";
    if (!d2) errs.asOf = "Please select a valid target date.";
    if (d1 && d2 && d1.getTime() > d2.getTime()) {
      errs.dob = "Date of birth must be on or before the target date.";
    }
    setErrors(errs);
    if (Object.keys(errs).length > 0 || !d1 || !d2) {
      setRes(null);
      return;
    }

    const { y, m, d } = ymdDiff(d1, d2);
    const totalDays = daysBetween(d1, d2);
    const totalMonths = y * 12 + m;
    const weeks = Math.floor(totalDays / 7);
    const nb = nextBirthday(d1, d2);
    const daysToNb = daysBetween(d2, nb);
    const nbWeekday = nb.toLocaleDateString("en-US", { weekday: "long" });

    setRes({
      main: `${y} years, ${m} months, ${d} days`,
      born: `Born ${d1.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })} (${d1.toLocaleDateString("en-US", { weekday: "long" })})`,
      rows: [
        { label: "Total months", value: `${totalMonths.toLocaleString("en-US")} months` },
        { label: "Total weeks", value: `${weeks.toLocaleString("en-US")} weeks, ${totalDays % 7} days` },
        { label: "Total days", value: `${totalDays.toLocaleString("en-US")} days` },
        { label: "Total hours", value: `${(totalDays * 24).toLocaleString("en-US")} hours` },
      ],
      nextBd: `${nb.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })} (${nbWeekday}) — ${daysToNb.toLocaleString("en-US")} days to go`,
      note:
        d1.getDate() === 29 && d1.getMonth() === 1
          ? "Born on February 29 — birthdays fall on March 1 in non-leap years."
          : "Age follows the standard calendar-borrowing method used on official documents.",
    });
  };

  const reset = () => {
    setDob("");
    setAsOf(toISODate(new Date()));
    setErrors({});
    setRes(null);
  };

  return (
    <CalcFormCard>
      <CalcInputs onCalc={handleCalc}>
        <Field label="Date of birth" htmlFor="age-dob" error={errors.dob} hint="Pick your birth date from the calendar.">
          <DateInput id="age-dob" value={dob} onChange={(v) => { setDob(v); setErrors((e) => ({ ...e, dob: "" })); }} invalid={!!errors.dob} describedBy="age-dob-error" />
        </Field>
        <Field label="Age at date" htmlFor="age-asof" error={errors.asOf} hint="Defaults to today — change it to calculate age at any other date.">
          <DateInput id="age-asof" value={asOf} onChange={(v) => { setAsOf(v); setErrors((e) => ({ ...e, asOf: "" })); }} invalid={!!errors.asOf} describedBy="age-asof-error" />
        </Field>
        <ActionButtons onReset={reset} />
      </CalcInputs>
      <ResultPanel emptyHint="Enter a date of birth and press Calculate to see the exact age.">
        {res && (
          <>
            <ResultMain label="Exact age" value={res.main} sub={res.born} />
            <ResultRows rows={res.rows} />
            <ResultNote>
              <span>
                <strong className="font-semibold text-foreground/90">Next birthday:</strong> {res.nextBd}
              </span>
            </ResultNote>
            <ResultNote>{res.note}</ResultNote>
          </>
        )}
      </ResultPanel>
    </CalcFormCard>
  );
}

/* ================================================================== */
/* EMI / Loan Calculator                                               */
/* ================================================================== */

export function EmiCalc() {
  const [currency, setCurrency] = React.useState("USD");
  const [amount, setAmount] = React.useState("");
  const [rate, setRate] = React.useState("");
  const [tenure, setTenure] = React.useState("");
  const [unit, setUnit] = React.useState("years");
  const [errors, setErrors] = React.useState<Record<string, string>>({});
  const [res, setRes] = React.useState<ReturnType<typeof calcEmi> | null>(null);
  const [principal, setPrincipal] = React.useState(0);

  const symbol = CURRENCIES.find((c) => c.code === currency)?.symbol ?? "";

  const handleCalc = () => {
    const errs: Record<string, string> = {};
    const P = parseNum(amount);
    const R = parseNum(rate);
    const T = parseNum(tenure);
    if (P === null || P <= 0) errs.amount = "Enter a loan amount greater than 0.";
    if (R === null || R < 0) errs.rate = "Enter the annual interest rate (0 or more).";
    if (R !== null && R > 100) errs.rate = "Interest rate looks too high — enter a rate below 100%.";
    if (T === null || T <= 0) errs.tenure = "Enter a tenure of at least 1.";
    const months = unit === "years" ? Math.round((T ?? 0) * 12) : Math.round(T ?? 0);
    if (months > 12 * 50) errs.tenure = "Maximum tenure is 50 years (600 months).";
    setErrors(errs);
    if (Object.keys(errs).length > 0 || P === null || P <= 0 || R === null || months <= 0) {
      setRes(null);
      return;
    }
    setPrincipal(P);
    setRes(calcEmi(P, R, months));
  };

  const reset = () => {
    setAmount("");
    setRate("");
    setTenure("");
    setUnit("years");
    setErrors({});
    setRes(null);
  };

  const interestShare = res && res.totalPayment > 0 ? (res.totalInterest / res.totalPayment) * 100 : 0;

  return (
    <>
      <CalcFormCard>
        <CalcInputs onCalc={handleCalc}>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Loan amount" htmlFor="emi-amount" error={errors.amount} hint="The principal you are borrowing.">
              <NumInput id="emi-amount" value={amount} onChange={(v) => { setAmount(v); setErrors((e) => ({ ...e, amount: "" })); }} placeholder="e.g. 250000" suffix={symbol} invalid={!!errors.amount} describedBy="emi-amount-error" />
            </Field>
            <Field label="Annual interest rate" htmlFor="emi-rate" error={errors.rate} hint="The rate quoted by your lender.">
              <NumInput id="emi-rate" value={rate} onChange={(v) => { setRate(v); setErrors((e) => ({ ...e, rate: "" })); }} placeholder="e.g. 8.5" suffix="%" invalid={!!errors.rate} describedBy="emi-rate-error" />
            </Field>
          </div>
          <ModePills
            legend="Tenure unit"
            name="tenure-unit"
            value={unit}
            onChange={setUnit}
            options={[
              { value: "years", label: "Years" },
              { value: "months", label: "Months" },
            ]}
          />
          <Field label="Loan tenure" htmlFor="emi-tenure" error={errors.tenure} hint={unit === "years" ? "How many years to repay the loan." : "How many months to repay the loan."}>
            <NumInput id="emi-tenure" value={tenure} onChange={(v) => { setTenure(v); setErrors((e) => ({ ...e, tenure: "" })); }} placeholder={unit === "years" ? "e.g. 20" : "e.g. 240"} suffix={unit} inputMode="numeric" invalid={!!errors.tenure} describedBy="emi-tenure-error" />
          </Field>
          <Field label="Currency symbol" htmlFor="emi-cur" hint="Display only — calculations are currency-agnostic.">
            <SelectInput id="emi-cur" value={currency} onChange={setCurrency} options={CURRENCIES.map((c) => ({ value: c.code, label: c.label }))} />
          </Field>
          <ActionButtons onReset={reset} />
        </CalcInputs>
        <ResultPanel emptyHint="Enter the loan details and press Calculate to see your monthly EMI.">
          {res && (
            <>
              <ResultMain
                label="Monthly EMI"
                value={fmtMoney(res.emi, symbol)}
                sub={`For ${fmtNum(principal, 0)} over ${res.years.length} year${res.years.length > 1 ? "s" : ""}`}
              />
              <ResultRows
                rows={[
                  { label: "Total interest payable", value: fmtMoney(res.totalInterest, symbol) },
                  { label: "Total repayment", value: fmtMoney(res.totalPayment, symbol), strong: true },
                ]}
              />
              <div className="pt-4">
                <div className="flex justify-between text-xs font-medium text-foreground/80">
                  <span>Principal {fmtNum(100 - interestShare, 1)}%</span>
                  <span>Interest {fmtNum(interestShare, 1)}%</span>
                </div>
                <div className="mt-1.5 flex h-2.5 w-full overflow-hidden rounded-full bg-muted" role="img" aria-label={`Principal ${fmtNum(100 - interestShare, 1)} percent, interest ${fmtNum(interestShare, 1)} percent`}>
                  <div className="h-full bg-emerald-500" style={{ width: `${100 - interestShare}%` }} />
                  <div className="h-full bg-amber-400" style={{ width: `${interestShare}%` }} />
                </div>
              </div>
              <ResultNote>Interest is charged monthly on the outstanding balance (reducing-balance method), matching how banks compute home, car and personal loans.</ResultNote>
            </>
          )}
        </ResultPanel>
      </CalcFormCard>

      {res && (
        <div className="mt-6 overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
          <h3 className="border-b border-border/70 px-5 py-4 text-base font-bold text-foreground">
            Yearly amortization breakdown
          </h3>
          <div className="thin-scrollbar max-h-96 overflow-x-auto overflow-y-auto">
            <table className="w-full min-w-[560px] text-sm">
              <thead className="sticky top-0 bg-muted/60 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                <tr>
                  <th className="px-5 py-3">Year</th>
                  <th className="px-5 py-3 text-right">Principal paid</th>
                  <th className="px-5 py-3 text-right">Interest paid</th>
                  <th className="px-5 py-3 text-right">Total paid</th>
                  <th className="px-5 py-3 text-right">Balance left</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/70">
                {res.years.map((yr) => (
                  <tr key={yr.year} className="hover:bg-emerald-500/10">
                    <td className="px-5 py-2.5 font-medium text-foreground/90">{yr.year}</td>
                    <td className="px-5 py-2.5 text-right text-foreground/80">{fmtMoney(yr.principal, symbol)}</td>
                    <td className="px-5 py-2.5 text-right text-foreground/80">{fmtMoney(yr.interest, symbol)}</td>
                    <td className="px-5 py-2.5 text-right text-foreground/80">{fmtMoney(yr.principal + yr.interest, symbol)}</td>
                    <td className="px-5 py-2.5 text-right font-medium text-foreground">{fmtMoney(yr.balance, symbol)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </>
  );
}

