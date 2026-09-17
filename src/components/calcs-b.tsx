"use client";

import * as React from "react";
import {
  ActionButtons,
  CalcFormCard,
  CalcInputs,
  Field,
  NumInput,
  ResultMain,
  ResultNote,
  ResultPanel,
  ResultRows,
} from "@/components/calc-ui";
import { calcBmiImperial, fmtNum, parseNum } from "@/lib/calc-helpers";

/* ================================================================== */
/* BMI Calculator — imperial only (feet + inches + pounds)             */
/* ================================================================== */

type BmiCat = {
  label: string;
  cls: string;
  dot: string;
};

function bmiCategory(bmi: number): BmiCat {
  if (bmi < 18.5) return { label: "Underweight", cls: "bg-amber-400/15 text-amber-600 dark:text-amber-400 border-amber-500/30", dot: "bg-amber-400" };
  if (bmi < 25) return { label: "Normal weight", cls: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30", dot: "bg-emerald-500" };
  if (bmi < 30) return { label: "Overweight", cls: "bg-orange-400/15 text-orange-600 dark:text-orange-400 border-orange-500/30", dot: "bg-orange-400" };
  return { label: "Obese", cls: "bg-red-500/15 text-red-600 dark:text-red-400 border-red-500/30", dot: "bg-red-500" };
}

/* Scale geometry: bar spans BMI 12 → 42 (30 units). Tick positions must
   match the colored segments exactly (6.5 / 6.5 / 5 / 12 units). */
const BMI_SCALE_MIN = 12;
const BMI_SCALE_MAX = 42;
const pct = (bmi: number) => ((bmi - BMI_SCALE_MIN) / (BMI_SCALE_MAX - BMI_SCALE_MIN)) * 100;

const SCALE_TICKS = [
  { label: "12", at: pct(BMI_SCALE_MIN), anchor: "left" },
  { label: "18.5", at: pct(18.5), anchor: "center" },
  { label: "25", at: pct(25), anchor: "center" },
  { label: "30", at: pct(30), anchor: "center" },
  { label: "40+", at: pct(BMI_SCALE_MAX), anchor: "right" },
] as const;

export function BmiCalc() {
  const [ft, setFt] = React.useState("");
  const [inch, setInch] = React.useState("");
  const [lb, setLb] = React.useState("");
  const [errors, setErrors] = React.useState<Record<string, string>>({});
  const [res, setRes] = React.useState<{ bmi: number; range: string; totalIn: number } | null>(null);

  const handleCalc = () => {
    const errs: Record<string, string> = {};
    const hFt = parseNum(ft);
    const hIn = parseNum(inch === "" ? "0" : inch);
    const w = parseNum(lb);

    if (hFt === null || !Number.isInteger(hFt) || hFt < 2 || hFt > 8) {
      errs.ft = "Enter whole feet between 2 and 8.";
    }
    if (hIn === null || hIn < 0 || hIn > 11.9) {
      errs.inch = "Enter inches between 0 and 11.9.";
    }
    if (w === null || w < 20 || w > 1100) {
      errs.lb = "Enter a weight between 20 and 1100 lb.";
    }

    if (Object.keys(errs).length > 0 || hFt === null || hIn === null || w === null) {
      setErrors(errs);
      setRes(null);
      return;
    }

    const out = calcBmiImperial(hFt, hIn, w);
    setErrors({});
    setRes({
      bmi: out.bmi,
      range: `${fmtNum(out.healthyMinLb, 0)} – ${fmtNum(out.healthyMaxLb, 0)} lb`,
      totalIn: hFt * 12 + hIn,
    });
  };

  const reset = () => {
    setFt(""); setInch(""); setLb("");
    setErrors({});
    setRes(null);
  };

  const cat = res ? bmiCategory(res.bmi) : null;
  const marker = res ? Math.min(Math.max(pct(res.bmi), 0), 100) : 0;

  return (
    <CalcFormCard>
      <CalcInputs onCalc={handleCalc}>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Height (feet)" htmlFor="bmi-ft" hint="Whole feet only — e.g. 5 for five feet." error={errors.ft}>
            <NumInput id="bmi-ft" value={ft} onChange={(v) => { setFt(v); setErrors((e) => ({ ...e, ft: "" })); }} placeholder="e.g. 5" suffix="ft" inputMode="numeric" invalid={!!errors.ft} describedBy="bmi-ft-error" />
          </Field>
          <Field label="Height (inches)" htmlFor="bmi-inch" hint="Leftover inches — 5 ft 9 in = feet 5, inches 9." error={errors.inch}>
            <NumInput id="bmi-inch" value={inch} onChange={(v) => { setInch(v); setErrors((e) => ({ ...e, inch: "" })); }} placeholder="e.g. 9" suffix="in" invalid={!!errors.inch} describedBy="bmi-inch-error" />
          </Field>
        </div>
        <Field label="Weight" htmlFor="bmi-lb" hint="Your weight in pounds (lb) — e.g. 160." error={errors.lb}>
          <NumInput id="bmi-lb" value={lb} onChange={(v) => { setLb(v); setErrors((e) => ({ ...e, lb: "" })); }} placeholder="e.g. 160" suffix="lb" invalid={!!errors.lb} describedBy="bmi-lb-error" />
        </Field>
        <ActionButtons onReset={reset} />
      </CalcInputs>
      <ResultPanel emptyHint="Enter your height in feet and inches and your weight in pounds, then press Calculate to see your BMI.">
        {res && cat && (
          <>
            <ResultMain label="Your BMI" value={fmtNum(res.bmi, 1)} sub={`Body Mass Index — WHO adult categories (at ${fmtNum(res.totalIn, 0)} in tall)`} />
            <div className="pt-4">
              <span className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm font-semibold ${cat.cls}`}>
                <span className={`size-2 rounded-full ${cat.dot}`} aria-hidden />
                {cat.label}
              </span>
            </div>
            <div className="pt-5" aria-hidden>
              <div className="relative">
                <div className="flex h-2.5 w-full overflow-hidden rounded-full">
                  <div className="h-full bg-amber-400" style={{ width: `${pct(18.5)}%` }} />
                  <div className="h-full bg-emerald-500" style={{ width: `${pct(25) - pct(18.5)}%` }} />
                  <div className="h-full bg-orange-400" style={{ width: `${pct(30) - pct(25)}%` }} />
                  <div className="h-full bg-red-500" style={{ width: `${100 - pct(30)}%` }} />
                </div>
                <div
                  className="absolute top-[-3px] size-4 -translate-x-1/2 rounded-full border-2 border-white bg-slate-900 shadow transition-all duration-500 dark:border-slate-950"
                  style={{ left: `${marker}%` }}
                />
                {SCALE_TICKS.map((t) => (
                  <span
                    key={t.label}
                    className={`absolute top-3.5 text-[10px] font-medium text-muted-foreground/90 ${
                      t.anchor === "left" ? "left-0" : t.anchor === "right" ? "right-0" : "-translate-x-1/2"
                    }`}
                    style={t.anchor === "center" ? { left: `${t.at}%` } : undefined}
                  >
                    {t.label}
                  </span>
                ))}
              </div>
              <div className="mt-7 grid grid-cols-4">
                <span className="text-[10px] font-semibold text-amber-600 dark:text-amber-400">Under</span>
                <span className="text-center text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">Normal</span>
                <span className="text-center text-[10px] font-semibold text-orange-600 dark:text-orange-400">Over</span>
                <span className="text-right text-[10px] font-semibold text-red-600 dark:text-red-400">Obese</span>
              </div>
            </div>
            <ResultRows rows={[{ label: "Healthy weight range for your height", value: res.range, strong: true }]} />
            <ResultNote>BMI is a screening indicator, not a diagnosis. Muscle mass, age and fat distribution all matter — discuss unusual results with a healthcare professional.</ResultNote>
          </>
        )}
      </ResultPanel>
    </CalcFormCard>
  );
}
