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
  calcCompound,
  countWeekdays,
  daysBetween,
  fmtMoney,
  fmtNum,
  parseISODate,
  parseNum,
  ymdDiff,
} from "@/lib/calc-helpers";

/* ================================================================== */
/* Compound Interest Calculator                                        */
/* ================================================================== */

const FREQ_OPTIONS = [
  { value: "1", label: "Annually (1/yr)" },
  { value: "2", label: "Semiannually (2/yr)" },
  { value: "4", label: "Quarterly (4/yr)" },
  { value: "12", label: "Monthly (12/yr)" },
  { value: "52", label: "Weekly (52/yr)" },
  { value: "365", label: "Daily (365/yr)" },
];

export function CompoundCalc() {
  const [currency, setCurrency] = React.useState("USD");
  const [principal, setPrincipal] = React.useState("");
  const [rate, setRate] = React.useState("");
  const [years, setYears] = React.useState("");
  const [freq, setFreq] = React.useState("12");
  const [monthly, setMonthly] = React.useState("");
  const [errors, setErrors] = React.useState<Record<string, string>>({});
  const [res, setRes] = React.useState<ReturnType<typeof calcCompound> | null>(null);

  const symbol = CURRENCIES.find((c) => c.code === currency)?.symbol ?? "";

  const handleCalc = () => {
    const errs: Record<string, string> = {};
    const P = parseNum(principal);
    const R = parseNum(rate);
    const T = parseNum(years);
    const M = monthly.trim() === "" ? 0 : parseNum(monthly);

    if (P === null || P < 0) errs.principal = "Enter a starting amount (0 or more).";
    if (R === null || R < 0) errs.rate = "Enter the annual interest rate (0 or more).";
    if (R !== null && R > 100) errs.rate = "Rate looks too high — enter a rate below 100%.";
    if (T === null || T <= 0) errs.years = "Enter a time greater than 0 years.";
    else if (T > 100) errs.years = "Maximum time is 100 years.";
    if (M === null || M < 0) errs.monthly = "Contribution must be 0 or more.";

    if (!errs.principal && !errs.monthly && ((P ?? 0) === 0 && (M ?? 0) === 0)) {
      errs.principal = "Enter a principal or a monthly contribution (at least one must be above 0).";
    }

    setErrors(errs);
    if (Object.keys(errs).length > 0 || P === null || R === null || T === null || M === null) {
      setRes(null);
      return;
    }
    setRes(calcCompound(P, R, T, Number(freq), M));
  };

  const reset = () => {
    setPrincipal(""); setRate(""); setYears(""); setFreq("12"); setMonthly("");
    setErrors({});
    setRes(null);
  };

  return (
    <>
      <CalcFormCard>
        <CalcInputs onCalc={handleCalc}>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Principal (starting amount)" htmlFor="ci-p" error={errors.principal} hint="The amount you start with.">
              <NumInput id="ci-p" value={principal} onChange={(v) => { setPrincipal(v); setErrors((e) => ({ ...e, principal: "" })); }} placeholder="e.g. 5000" suffix={symbol} invalid={!!errors.principal} describedBy="ci-p-error" />
            </Field>
            <Field label="Annual interest rate" htmlFor="ci-r" error={errors.rate} hint="Per year — e.g. 8 for 8% a year.">
              <NumInput id="ci-r" value={rate} onChange={(v) => { setRate(v); setErrors((e) => ({ ...e, rate: "" })); }} placeholder="e.g. 8" suffix="%" invalid={!!errors.rate} describedBy="ci-r-error" />
            </Field>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Time" htmlFor="ci-t" error={errors.years} hint="Decimals allowed, e.g. 7.5.">
              <NumInput id="ci-t" value={years} onChange={(v) => { setYears(v); setErrors((e) => ({ ...e, years: "" })); }} placeholder="e.g. 10" suffix="years" invalid={!!errors.years} describedBy="ci-t-error" />
            </Field>
            <Field label="Monthly contribution (optional)" htmlFor="ci-m" error={errors.monthly} hint="Extra amount added at the end of every month.">
              <NumInput id="ci-m" value={monthly} onChange={(v) => { setMonthly(v); setErrors((e) => ({ ...e, monthly: "" })); }} placeholder="e.g. 100" suffix={symbol} invalid={!!errors.monthly} describedBy="ci-m-error" />
            </Field>
          </div>
          <Field label="Compounding frequency" htmlFor="ci-f" hint="How often interest is added to the balance.">
            <SelectInput id="ci-f" value={freq} onChange={setFreq} options={FREQ_OPTIONS} />
          </Field>
          <Field label="Currency symbol" htmlFor="ci-cur" hint="Display only — calculations are currency-agnostic.">
            <SelectInput id="ci-cur" value={currency} onChange={setCurrency} options={CURRENCIES.map((c) => ({ value: c.code, label: c.label }))} />
          </Field>
          <ActionButtons onReset={reset} />
        </CalcInputs>
        <ResultPanel emptyHint="Enter your investment details and press Calculate to project the growth.">
          {res && (
            <>
              <ResultMain
                label="Future value"
                value={fmtMoney(res.futureValue, symbol)}
                sub={`After ${fmtNum(res.yearly.length > 0 ? res.yearly[res.yearly.length - 1].year : 0, 0)}+ years of compounding`}
              />
              <ResultRows
                rows={[
                  { label: "Total invested", value: fmtMoney(res.totalPrincipal, symbol) },
                  { label: "Total interest earned", value: fmtMoney(res.totalInterest, symbol), strong: true },
                  { label: "Growth from principal alone", value: fmtMoney(res.lumpFV, symbol) },
                  ...(res.contribFV > 0 ? [{ label: "Growth from contributions", value: fmtMoney(res.contribFV, symbol) }] : []),
                ]}
              />
              <ResultNote>Contributions are added at the end of each month and earn the equivalent effective monthly rate, so results are exact for any compounding frequency.</ResultNote>
            </>
          )}
        </ResultPanel>
      </CalcFormCard>

      {res && res.yearly.length > 1 && (
        <div className="mt-6 overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
          <h3 className="border-b border-border/70 px-5 py-4 text-base font-bold text-foreground">
            Year-by-year growth
          </h3>
          <div className="thin-scrollbar max-h-96 overflow-x-auto overflow-y-auto">
            <table className="w-full min-w-[420px] text-sm">
              <thead className="sticky top-0 bg-muted/60 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                <tr>
                  <th className="px-5 py-3">Year</th>
                  <th className="px-5 py-3 text-right">Total invested</th>
                  <th className="px-5 py-3 text-right">Portfolio value</th>
                  <th className="px-5 py-3 text-right">Interest earned</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/70">
                {res.yearly.map((yr) => (
                  <tr key={yr.year} className="hover:bg-emerald-500/10">
                    <td className="px-5 py-2.5 font-medium text-foreground/90">{yr.year}</td>
                    <td className="px-5 py-2.5 text-right text-foreground/80">{fmtMoney(yr.invested, symbol)}</td>
                    <td className="px-5 py-2.5 text-right font-medium text-foreground">{fmtMoney(yr.value, symbol)}</td>
                    <td className="px-5 py-2.5 text-right text-emerald-600 dark:text-emerald-400">{fmtMoney(yr.value - yr.invested, symbol)}</td>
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

/* ================================================================== */
/* Discount Calculator                                                 */
/* ================================================================== */

export function DiscountCalc() {
  const [mode, setMode] = React.useState("percent");
  const [price, setPrice] = React.useState("");
  const [discount, setDiscount] = React.useState("");
  const [errors, setErrors] = React.useState<Record<string, string>>({});
  const [res, setRes] = React.useState<{ saved: number; final: number; effPct: number } | null>(null);

  const handleCalc = () => {
    const errs: Record<string, string> = {};
    const P = parseNum(price);
    const D = parseNum(discount);
    if (P === null || P <= 0) errs.price = "Enter an original price greater than 0.";

    if (mode === "percent") {
      if (D === null || D <= 0) errs.discount = "Enter a discount percentage above 0.";
      else if (D > 100) errs.discount = "A percentage discount cannot exceed 100%.";
      if (!errs.price && !errs.discount && P !== null && D !== null) {
        const saved = (P * D) / 100;
        setRes({ saved, final: P - saved, effPct: D });
      } else setRes(null);
    } else {
      if (D === null || D <= 0) errs.discount = "Enter a discount amount above 0.";
      else if (P !== null && D >= P) errs.discount = "The discount cannot be more than the original price.";
      if (!errs.price && !errs.discount && P !== null && D !== null) {
        setRes({ saved: D, final: P - D, effPct: (D / P) * 100 });
      } else setRes(null);
    }
    setErrors(errs);
  };

  const reset = () => {
    setPrice(""); setDiscount("");
    setErrors({});
    setRes(null);
  };

  return (
    <CalcFormCard>
      <CalcInputs onCalc={handleCalc}>
        <ModePills
          legend="Discount type"
          name="disc-mode"
          value={mode}
          onChange={(v) => { setMode(v); setErrors({}); setRes(null); }}
          options={[
            { value: "percent", label: "% off" },
            { value: "amount", label: "Amount off" },
          ]}
        />
        <Field label="Original price" htmlFor="disc-price" error={errors.price} hint="The price before any discount.">
          <NumInput id="disc-price" value={price} onChange={(v) => { setPrice(v); setErrors((e) => ({ ...e, price: "" })); }} placeholder="e.g. 120" suffix="$" invalid={!!errors.price} describedBy="disc-price-error" />
        </Field>
        <Field
          label={mode === "percent" ? "Discount percentage" : "Discount amount"}
          htmlFor="disc-val"
          error={errors.discount}
          hint={mode === "percent" ? "The percentage off shown in the sale." : "The money value of the discount, e.g. a coupon."}
        >
          <NumInput id="disc-val" value={discount} onChange={(v) => { setDiscount(v); setErrors((e) => ({ ...e, discount: "" })); }} placeholder={mode === "percent" ? "e.g. 30" : "e.g. 36"} suffix={mode === "percent" ? "%" : "$"} invalid={!!errors.discount} describedBy="disc-val-error" />
        </Field>
        <ActionButtons onReset={reset} />
      </CalcInputs>
      <ResultPanel emptyHint="Enter the price and discount, then press Calculate to see what you'll pay.">
        {res && (
          <>
            <ResultMain label="Final price" value={`$${fmtNum(res.final, 2)}`} sub={`Original $${fmtNum(parseNum(price) ?? 0, 2)}`} />
            <ResultRows
              rows={[
                { label: "You save", value: `$${fmtNum(res.saved, 2)}`, strong: true },
                { label: "Effective discount", value: `${fmtNum(res.effPct, 2)}%` },
              ]}
            />
            <ResultNote>The $ sign is a display placeholder — savings and final price are the same numbers whatever your currency.</ResultNote>
          </>
        )}
      </ResultPanel>
    </CalcFormCard>
  );
}

/* ================================================================== */
/* Salary Calculator                                                   */
/* ================================================================== */

export function SalaryCalc() {
  const [currency, setCurrency] = React.useState("USD");
  const [gross, setGross] = React.useState("");
  const [period, setPeriod] = React.useState("year");
  const [tax, setTax] = React.useState("");
  const [insurance, setInsurance] = React.useState("");
  const [retirement, setRetirement] = React.useState("");
  const [other, setOther] = React.useState("");
  const [hours, setHours] = React.useState("");
  const [errors, setErrors] = React.useState<Record<string, string>>({});
  const [res, setRes] = React.useState<{
    annualGross: number;
    deductions: { label: string; pct: number; annual: number }[];
    totalDeduction: number;
    netAnnual: number;
    takeHomePct: number;
    hourly: number | null;
  } | null>(null);

  const symbol = CURRENCIES.find((c) => c.code === currency)?.symbol ?? "";

  const pctField = (
    id: string,
    label: string,
    value: string,
    set: (v: string) => void,
    key: string,
    hint?: string
  ) => (
    <Field label={label} htmlFor={id} error={errors[key]} hint={hint}>
      <NumInput id={id} value={value} onChange={(v) => { set(v); setErrors((e) => ({ ...e, [key]: "" })); }} placeholder="e.g. 15" suffix="%" invalid={!!errors[key]} describedBy={`${id}-error`} />
    </Field>
  );

  const handleCalc = () => {
    const errs: Record<string, string> = {};
    const G = parseNum(gross);
    const pcts = [tax, insurance, retirement, other].map((s) => (s.trim() === "" ? 0 : parseNum(s)));
    const H = hours.trim() === "" ? null : parseNum(hours);

    if (G === null || G <= 0) errs.gross = "Enter your gross salary greater than 0.";
    const labels = ["tax", "insurance", "retirement", "other"];
    pcts.forEach((p, i) => {
      if (p === null || p < 0) errs[labels[i]] = "Enter a percentage (0 or more).";
      else if (p > 100) errs[labels[i]] = "A percentage cannot exceed 100.";
    });
    const total = pcts.reduce((a, b) => a + (b ?? 0), 0);
    if (total > 100) errs.other = `Total deductions (${fmtNum(total, 1)}%) exceed 100% of your salary.`;
    if (H !== null && (H <= 0 || H > 100)) errs.hours = "Enter weekly hours between 1 and 100.";

    setErrors(errs);
    if (Object.keys(errs).length > 0 || G === null || G <= 0 || pcts.some((p) => p === null)) {
      setRes(null);
      return;
    }

    const annualGross = period === "month" ? G * 12 : G;
    const [t, ins, ret, oth] = pcts as number[];
    const deductions = [
      { label: "Income tax", pct: t, annual: (annualGross * t) / 100 },
      { label: "Social insurance", pct: ins, annual: (annualGross * ins) / 100 },
      { label: "Retirement / pension", pct: ret, annual: (annualGross * ret) / 100 },
      ...(oth > 0 ? [{ label: "Other deductions", pct: oth, annual: (annualGross * oth) / 100 }] : []),
    ];
    const totalDeduction = (annualGross * total) / 100;
    const netAnnual = annualGross - totalDeduction;
    setRes({
      annualGross,
      deductions,
      totalDeduction,
      netAnnual,
      takeHomePct: (netAnnual / annualGross) * 100,
      hourly: H !== null ? netAnnual / (H * 52) : null,
    });
  };

  const reset = () => {
    setGross(""); setPeriod("year"); setTax(""); setInsurance(""); setRetirement(""); setOther(""); setHours("");
    setErrors({});
    setRes(null);
  };

  return (
    <CalcFormCard>
      <CalcInputs onCalc={handleCalc}>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Gross salary" htmlFor="sal-gross" error={errors.gross} hint="Before any deductions.">
            <NumInput id="sal-gross" value={gross} onChange={(v) => { setGross(v); setErrors((e) => ({ ...e, gross: "" })); }} placeholder="e.g. 60000" suffix={symbol} invalid={!!errors.gross} describedBy="sal-gross-error" />
          </Field>
          <div className="flex flex-col justify-end">
            <ModePills
              legend="That amount is…"
              name="sal-period"
              value={period}
              onChange={setPeriod}
              options={[
                { value: "year", label: "Per year" },
                { value: "month", label: "Per month" },
              ]}
            />
          </div>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          {pctField("sal-tax", "Income tax rate", tax, setTax, "tax", "Your effective income-tax percentage.")}
          {pctField("sal-ins", "Social insurance rate", insurance, setInsurance, "insurance", "Social security / national insurance %.")}
          {pctField("sal-ret", "Retirement / pension rate", retirement, setRetirement, "retirement", "Your contribution percentage.")}
          {pctField("sal-oth", "Other deductions (optional)", other, setOther, "other", "Health plans, union dues, etc.")}
        </div>
        <Field label="Working hours per week (optional)" htmlFor="sal-hours" error={errors.hours} hint="Used to estimate your net hourly rate.">
          <NumInput id="sal-hours" value={hours} onChange={(v) => { setHours(v); setErrors((e) => ({ ...e, hours: "" })); }} placeholder="e.g. 40" suffix="hrs" invalid={!!errors.hours} describedBy="sal-hours-error" />
        </Field>
        <Field label="Currency symbol" htmlFor="sal-cur" hint="Display only — calculations are currency-agnostic.">
          <SelectInput id="sal-cur" value={currency} onChange={setCurrency} options={CURRENCIES.map((c) => ({ value: c.code, label: c.label }))} />
        </Field>
        <ActionButtons onReset={reset} />
      </CalcInputs>
      <ResultPanel emptyHint="Enter your gross salary and deduction rates, then press Calculate.">
        {res && (
          <>
            <ResultMain
              label="Net monthly take-home"
              value={fmtMoney(res.netAnnual / 12, symbol)}
              sub={`${fmtMoney(res.netAnnual, symbol)} per year · ${fmtNum(res.takeHomePct, 1)}% take-home rate`}
            />
            <ResultRows
              rows={[
                ...res.deductions.map((d) => ({
                  label: `${d.label} (${fmtNum(d.pct, 2)}%)`,
                  value: `${fmtMoney(d.annual / 12, symbol)}/mo`,
                })),
                { label: "Total deductions", value: `${fmtMoney(res.totalDeduction / 12, symbol)}/mo` },
                { label: "Net weekly (approx.)", value: fmtMoney(res.netAnnual / 52, symbol) },
                ...(res.hourly !== null ? [{ label: "Net hourly (approx.)", value: fmtMoney(res.hourly, symbol) }] : []),
              ]}
            />
            <ResultNote>Flat-percentage model: each deduction applies to gross pay. For progressive tax systems, enter your effective (average) tax rate rather than your top bracket rate.</ResultNote>
          </>
        )}
      </ResultPanel>
    </CalcFormCard>
  );
}

/* ================================================================== */
/* Date Difference Calculator                                          */
/* ================================================================== */

export function DateDiffCalc() {
  const [start, setStart] = React.useState("");
  const [end, setEnd] = React.useState("");
  const [errors, setErrors] = React.useState<Record<string, string>>({});
  const [res, setRes] = React.useState<{
    main: string;
    totalDays: number;
    weekdays: number;
    weekendDays: number;
    swapped: boolean;
    spanNote: string;
  } | null>(null);

  const handleCalc = () => {
    const errs: Record<string, string> = {};
    const d1 = parseISODate(start);
    const d2 = parseISODate(end);
    if (!d1) errs.start = "Please select a valid start date.";
    if (!d2) errs.end = "Please select a valid end date.";
    setErrors(errs);
    if (Object.keys(errs).length > 0 || !d1 || !d2) {
      setRes(null);
      return;
    }

    const swapped = d2.getTime() < d1.getTime();
    const a = swapped ? d2 : d1;
    const b = swapped ? d1 : d2;

    const { y, m, d } = ymdDiff(a, b);
    const totalDays = daysBetween(a, b);
    const { weekdays, weekendDays } = countWeekdays(a, totalDays);

    setRes({
      main: `${y} years, ${m} months, ${d} days`,
      totalDays,
      weekdays,
      weekendDays,
      swapped,
      spanNote: `${a.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })} → ${b.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}`,
    });
  };

  const reset = () => {
    setStart(""); setEnd("");
    setErrors({});
    setRes(null);
  };

  const weeks = res ? Math.floor(res.totalDays / 7) : 0;

  return (
    <CalcFormCard>
      <CalcInputs onCalc={handleCalc}>
        <Field label="Start date" htmlFor="dd-start" error={errors.start} hint="The earlier date.">
          <DateInput id="dd-start" value={start} onChange={(v) => { setStart(v); setErrors((e) => ({ ...e, start: "" })); }} invalid={!!errors.start} describedBy="dd-start-error" />
        </Field>
        <Field label="End date" htmlFor="dd-end" error={errors.end} hint="The later date.">
          <DateInput id="dd-end" value={end} onChange={(v) => { setEnd(v); setErrors((e) => ({ ...e, end: "" })); }} invalid={!!errors.end} describedBy="dd-end-error" />
        </Field>
        <ActionButtons onReset={reset} />
      </CalcInputs>
      <ResultPanel emptyHint="Pick two dates and press Calculate to measure the time between them.">
        {res && (
          <>
            <ResultMain label="Time between" value={res.main} sub={res.spanNote} />
            <ResultRows
              rows={[
                { label: "Total days", value: res.totalDays.toLocaleString("en-US"), strong: true },
                { label: "Weeks and days", value: `${weeks.toLocaleString("en-US")} weeks, ${res.totalDays % 7} days` },
                { label: "Weekdays (Mon–Fri)", value: res.weekdays.toLocaleString("en-US") },
                { label: "Weekend days", value: res.weekendDays.toLocaleString("en-US") },
              ]}
            />
            {res.swapped && <ResultNote>The end date was earlier than the start date, so they were swapped — the duration is the same in either direction.</ResultNote>}
            <ResultNote>Business days follow the Mon–Fri convention and don't exclude public holidays. Counting is exclusive of the start date: Jan 1 → Jan 2 equals 1 day.</ResultNote>
          </>
        )}
      </ResultPanel>
    </CalcFormCard>
  );
}
