/* ------------------------------------------------------------------ */
/* Number helpers                                                      */
/* ------------------------------------------------------------------ */

/** Parse a user-entered number. Accepts commas. Returns null if invalid. */
export function parseNum(raw: string): number | null {
  const s = (raw ?? "").trim().replace(/,/g, "");
  if (!s) return null;
  const n = Number(s);
  return Number.isFinite(n) ? n : null;
}

/** Locale-formatted number with up to `dp` decimals. */
export function fmtNum(n: number, dp = 2): string {
  if (!Number.isFinite(n)) return "—";
  return n.toLocaleString("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: dp,
  });
}

/* ------------------------------------------------------------------ */
/* Currency                                                            */
/* ------------------------------------------------------------------ */

export interface Currency {
  code: string;
  symbol: string;
  label: string;
}

export const CURRENCIES: Currency[] = [
  { code: "USD", symbol: "$", label: "$ Dollar" },
  { code: "EUR", symbol: "€", label: "€ Euro" },
  { code: "GBP", symbol: "£", label: "£ Pound" },
  { code: "INR", symbol: "₹", label: "₹ Rupee" },
  { code: "JPY", symbol: "¥", label: "¥ Yen" },
  { code: "NONE", symbol: "", label: "No symbol" },
];

export function getCurrency(code: string): Currency {
  return CURRENCIES.find((c) => c.code === code) ?? CURRENCIES[0];
}

export function fmtMoney(n: number, symbol: string, dp = 2): string {
  const s = fmtNum(n, dp);
  return symbol ? `${symbol}${s}` : s;
}

/* ------------------------------------------------------------------ */
/* Date helpers                                                        */
/* ------------------------------------------------------------------ */

export function toISODate(d: Date): string {
  const p = (x: number) => String(x).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

export function parseISODate(s: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s ?? "");
  if (!m) return null;
  const y = Number(m[1]);
  const mo = Number(m[2]);
  const d = Number(m[3]);
  if (mo < 1 || mo > 12 || d < 1 || d > 31) return null;
  const date = new Date(y, mo - 1, d);
  // Reject rollovers like 2024-02-31 → Mar 2
  if (date.getFullYear() !== y || date.getMonth() !== mo - 1 || date.getDate() !== d) {
    return null;
  }
  return date;
}

export function fmtDate(d: Date): string {
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function daysInMonth(year: number, month0: number): number {
  return new Date(year, month0 + 1, 0).getDate();
}

/** Whole-day difference between two local dates (b - a), DST-safe. */
export function daysBetween(a: Date, b: Date): number {
  const utc = (d: Date) => Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());
  return Math.round((utc(b) - utc(a)) / 86_400_000);
}

/**
 * Calendar difference between two dates in years, months and days.
 * Uses the standard "borrowing" method, matching how humans count age.
 */
export function ymdDiff(start: Date, end: Date): { y: number; m: number; d: number } {
  let y = end.getFullYear() - start.getFullYear();
  let m = end.getMonth() - start.getMonth();
  let d = end.getDate() - start.getDate();
  if (d < 0) {
    // borrow days from the month preceding `end`
    d += daysInMonth(end.getFullYear(), end.getMonth() - 1);
    m -= 1;
  }
  if (m < 0) {
    m += 12;
    y -= 1;
  }
  return { y, m, d };
}

/** Count weekdays (Mon–Fri) among the first `total` days starting at `start`. */
export function countWeekdays(
  start: Date,
  total: number
): { weekdays: number; weekendDays: number } {
  let weekdays = 0;
  for (let i = 0; i < total; i++) {
    const day = new Date(
      start.getFullYear(),
      start.getMonth(),
      start.getDate() + i
    ).getDay();
    if (day !== 0 && day !== 6) weekdays++;
  }
  return { weekdays, weekendDays: total - weekdays };
}

/** Next occurrence of a birthday (Feb 29 → Mar 1 in non-leap years). */
export function nextBirthday(dob: Date, asOf: Date): Date {
  const y = asOf.getFullYear();
  let cand = new Date(y, dob.getMonth(), dob.getDate());
  if (cand.getTime() <= asOf.getTime()) {
    cand = new Date(y + 1, dob.getMonth(), dob.getDate());
  }
  return cand;
}

/* ------------------------------------------------------------------ */
/* Finance helpers                                                     */
/* ------------------------------------------------------------------ */

export interface EmiYear {
  year: number;
  principal: number;
  interest: number;
  balance: number;
}

export interface EmiResult {
  emi: number;
  totalInterest: number;
  totalPayment: number;
  years: EmiYear[];
}

/**
 * Standard reducing-balance EMI:
 *   EMI = P·r·(1+r)^n / ((1+r)^n − 1),  r = annual rate / 12 / 100
 * At 0% interest, EMI = P / n.
 */
export function calcEmi(P: number, annualRate: number, months: number): EmiResult {
  const r = annualRate / 1200;
  const emi =
    r === 0
      ? P / months
      : (P * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1);

  const years: EmiYear[] = [];
  let balance = P;
  const totalYears = Math.ceil(months / 12);

  for (let y = 0; y < totalYears; y++) {
    let principalPaid = 0;
    let interestPaid = 0;
    for (let m = 0; m < 12 && y * 12 + m < months; m++) {
      const interest = balance * r;
      let principal = emi - interest;
      if (principal > balance) principal = balance;
      principalPaid += principal;
      interestPaid += interest;
      balance -= principal;
    }
    years.push({
      year: y + 1,
      principal: principalPaid,
      interest: interestPaid,
      balance: Math.max(balance, 0),
    });
  }

  return {
    emi,
    totalInterest: emi * months - P,
    totalPayment: emi * months,
    years,
  };
}

export interface CompoundResult {
  futureValue: number;
  totalPrincipal: number;
  totalInterest: number;
  lumpFV: number;
  contribFV: number;
  yearly: { year: number; value: number; invested: number }[];
}

/**
 * Compound interest with optional end-of-month contributions.
 *   Lump sum:  FV = P·(1 + r/n)^(n·t)
 *   Monthly contributions use the equivalent effective monthly rate
 *   i = (1 + r/n)^(n/12) − 1, so results stay exact for any compounding
 *   frequency:  FV_contrib = m·((1+i)^N − 1)/i   (N = total months)
 */
export function calcCompound(
  P: number,
  annualRate: number,
  years: number,
  freq: number,
  monthlyContribution: number
): CompoundResult {
  const r = annualRate / 100;
  const N = Math.round(years * 12);
  const growth = (t: number) => Math.pow(1 + r / freq, freq * t);
  const iM = Math.pow(1 + r / freq, freq / 12) - 1;
  const contribFV =
    monthlyContribution > 0
      ? monthlyContribution *
        (iM > 0 ? (Math.pow(1 + iM, N) - 1) / iM : N)
      : 0;
  const lumpFV = P * growth(years);
  const futureValue = lumpFV + contribFV;
  const totalPrincipal = P + monthlyContribution * N;

  const yearly: { year: number; value: number; invested: number }[] = [];
  const rows = Math.min(Math.ceil(years), 50);
  for (let y = 1; y <= rows; y++) {
    const t = Math.min(y, years);
    const cN = Math.round(t * 12);
    const cFV =
      monthlyContribution > 0
        ? monthlyContribution *
          (iM > 0 ? (Math.pow(1 + iM, cN) - 1) / iM : cN)
        : 0;
    yearly.push({
      year: y,
      value: P * growth(t) + cFV,
      invested: P + monthlyContribution * cN,
    });
    if (y >= years) break;
  }

  return {
    futureValue,
    totalPrincipal,
    totalInterest: futureValue - totalPrincipal,
    lumpFV,
    contribFV,
    yearly,
  };
}

/* ------------------------------------------------------------------ */
/* BMI (imperial: feet + inches + pounds)                              */
/* ------------------------------------------------------------------ */

export interface BmiResult {
  /** WHO Body Mass Index, unrounded. */
  bmi: number;
  /** Lower bound of the healthy weight range (BMI 18.5) in pounds. */
  healthyMinLb: number;
  /** Upper bound of the healthy weight range (BMI 24.9) in pounds. */
  healthyMaxLb: number;
  /** WHO adult category label. */
  category: "Underweight" | "Normal weight" | "Overweight" | "Obese";
}

/**
 * BMI from imperial inputs: BMI = 703 × lb ÷ in².
 * WHO adult (20+) bands: <18.5 underweight, 18.5–24.9 normal,
 * 25–29.9 overweight, ≥30 obese.
 */
export function calcBmiImperial(heightFt: number, heightIn: number, weightLb: number): BmiResult {
  const totalIn = heightFt * 12 + heightIn;
  const bmi = (703 * weightLb) / (totalIn * totalIn);
  const category: BmiResult["category"] =
    bmi < 18.5 ? "Underweight" : bmi < 25 ? "Normal weight" : bmi < 30 ? "Overweight" : "Obese";
  return {
    bmi,
    healthyMinLb: (18.5 * totalIn * totalIn) / 703,
    healthyMaxLb: (24.9 * totalIn * totalIn) / 703,
    category,
  };
}

/* ------------------------------------------------------------------ */
/* GPA                                                                 */
/* ------------------------------------------------------------------ */

/* Grade scales live in grade-scales.ts (single source of truth for all
   GPA/CGPA/university calculators). */
