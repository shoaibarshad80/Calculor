import {
  Award,
  Banknote,
  BookOpenCheck,
  Cake,
  CalendarDays,
  CalendarRange,
  Calculator,
  GraduationCap,
  HeartPulse,
  Landmark,
  Percent,
  ShoppingBag,
  Tag,
  TrendingUp,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { UNIVERSITIES, type University } from "@/lib/universities";

/* ------------------------------------------------------------------ */
/* Categories                                                          */
/* ------------------------------------------------------------------ */

export type CategoryId =
  | "math"
  | "finance"
  | "education"
  | "health"
  | "datetime"
  | "everyday";

export interface Category {
  id: CategoryId;
  name: string;
  icon: LucideIcon;
  tagline: string;
  description: string;
  /** tailwind classes for the icon chip */
  chip: string;
  badge: string;
}

export const CATEGORIES: Category[] = [
  {
    id: "math",
    name: "Math",
    icon: Calculator,
    tagline: "Everyday percentage math",
    description:
      "Quick and reliable percentage tools for shopping, budgeting, grades and everyday number crunching.",
    chip: "bg-violet-100 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300",
    badge: "bg-violet-50 text-violet-700 border-violet-200 dark:bg-violet-500/10 dark:text-violet-300 dark:border-violet-500/30",
  },
  {
    id: "finance",
    name: "Finance",
    icon: Banknote,
    tagline: "Loans, savings & salary",
    description:
      "Plan loans, grow savings and understand your take-home pay with clear, accurate finance calculators.",
    chip: "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300",
    badge: "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-300 dark:border-emerald-500/30",
  },
  {
    id: "education",
    name: "Education",
    icon: GraduationCap,
    tagline: "Grades made simple",
    description:
      "Track your academic performance semester by semester with student-friendly GPA, CGPA and grade calculators.",
    chip: "bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300",
    badge: "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-500/10 dark:text-amber-300 dark:border-amber-500/30",
  },
  {
    id: "health",
    name: "Health",
    icon: HeartPulse,
    tagline: "Know your numbers",
    description:
      "Simple health screening tools that help you understand where your body metrics stand.",
    chip: "bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300",
    badge: "bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-500/10 dark:text-rose-300 dark:border-rose-500/30",
  },
  {
    id: "datetime",
    name: "Date & Time",
    icon: CalendarDays,
    tagline: "Age & date answers",
    description:
      "Countdowns, birthdays, deadlines and durations — calendar math without the guesswork.",
    chip: "bg-teal-100 text-teal-700 dark:bg-teal-500/15 dark:text-teal-300",
    badge: "bg-teal-50 text-teal-700 border-teal-200 dark:bg-teal-500/10 dark:text-teal-300 dark:border-teal-500/30",
  },
  {
    id: "everyday",
    name: "Everyday",
    icon: ShoppingBag,
    tagline: "Daily-life helpers",
    description:
      "The tools people reach for most — sale prices, quick savings and smart shopping decisions.",
    chip: "bg-orange-100 text-orange-700 dark:bg-orange-500/15 dark:text-orange-300",
    badge: "bg-orange-50 text-orange-700 border-orange-200 dark:bg-orange-500/10 dark:text-orange-300 dark:border-orange-500/30",
  },
];

export function getCategory(id: CategoryId): Category {
  return CATEGORIES.find((c) => c.id === id) ?? CATEGORIES[0];
}

/* ------------------------------------------------------------------ */
/* Calculators                                                         */
/* ------------------------------------------------------------------ */

export interface CalcMeta {
  slug: string;
  name: string;
  short: string;
  category: CategoryId;
  icon: LucideIcon;
  keywords: string[];
  popular?: boolean;
  related: string[];
}

/** Every calculator lives at its own SEO-friendly path: /{slug}-calculator */
export function calcPath(slug: string): string {
  return `/${slug}-calculator`;
}

export const CALCULATORS: CalcMeta[] = [
  {
    slug: "percentage",
    name: "Percentage Calculator",
    short: "Find percentages, shares and changes in seconds.",
    category: "math",
    icon: Percent,
    keywords: [
      "percent", "percentage", "what percent", "percent of", "percentage change",
      "increase", "decrease", "ratio", "tip", "marks percentage",
    ],
    popular: true,
    related: ["discount", "compound-interest", "grade"],
  },
  {
    slug: "age",
    name: "Age Calculator",
    short: "Exact age in years, months and days.",
    category: "datetime",
    icon: Cake,
    keywords: [
      "age", "birthday", "how old", "date of birth", "dob", "years months days", "next birthday",
    ],
    popular: true,
    related: ["date-difference", "bmi", "percentage"],
  },
  {
    slug: "emi",
    name: "EMI / Loan Calculator",
    short: "Monthly payments and full loan cost breakdown.",
    category: "finance",
    icon: Landmark,
    keywords: [
      "emi", "loan", "mortgage", "home loan", "car loan", "installment",
      "amortization", "monthly payment", "interest",
    ],
    popular: true,
    related: ["compound-interest", "salary", "percentage"],
  },
  {
    slug: "bmi",
    name: "BMI Calculator",
    short: "Check your Body Mass Index and healthy range.",
    category: "health",
    icon: HeartPulse,
    keywords: [
      "bmi", "body mass index", "weight", "healthy weight", "obesity", "overweight", "fitness",
    ],
    popular: true,
    related: ["age", "percentage", "date-difference"],
  },
  {
    slug: "gpa",
    name: "GPA Calculator",
    short: "Semester GPA with credit hours and grade points.",
    category: "education",
    icon: GraduationCap,
    keywords: [
      "gpa", "grade point average", "grades", "college", "university", "credits",
      "semester", "4.0 scale", "harvard", "mit", "oxford", "riphah", "engineering gpa",
    ],
    popular: true,
    related: ["cgpa", "grade", "percentage"],
  },
  {
    slug: "cgpa",
    name: "CGPA Calculator",
    short: "Cumulative GPA across all your semesters.",
    category: "education",
    icon: Award,
    keywords: [
      "cgpa", "cumulative gpa", "sgpa", "semester", "percentage", "academic",
      "transcript", "10 point cgpa",
    ],
    popular: true,
    related: ["gpa", "grade", "percentage"],
  },
  {
    slug: "grade",
    name: "Grade Calculator",
    short: "Weighted final grade from tests and assignments.",
    category: "education",
    icon: BookOpenCheck,
    keywords: [
      "grade", "weighted grade", "final grade", "test average", "assignment",
      "exam grade", "marks", "letter grade",
    ],
    related: ["gpa", "cgpa", "percentage"],
  },
  {
    slug: "compound-interest",
    name: "Compound Interest Calculator",
    short: "Watch savings grow with the power of compounding.",
    category: "finance",
    icon: TrendingUp,
    keywords: [
      "compound interest", "investment", "savings", "future value", "growth",
      "ci", "interest rate",
    ],
    popular: true,
    related: ["emi", "salary", "percentage"],
  },
  {
    slug: "discount",
    name: "Discount Calculator",
    short: "Sale prices and real savings at a glance.",
    category: "everyday",
    icon: Tag,
    keywords: [
      "discount", "sale", "percent off", "savings", "price", "offer", "deal", "coupon",
    ],
    popular: true,
    related: ["percentage", "emi", "compound-interest"],
  },
  {
    slug: "salary",
    name: "Salary Calculator",
    short: "From gross pay to real take-home salary.",
    category: "finance",
    icon: Wallet,
    keywords: [
      "salary", "take home", "net pay", "gross", "ctc", "in hand", "wage",
      "payroll", "deductions",
    ],
    popular: true,
    related: ["emi", "compound-interest", "percentage"],
  },
  {
    slug: "date-difference",
    name: "Date Difference Calculator",
    short: "Days, weeks and months between two dates.",
    category: "datetime",
    icon: CalendarRange,
    keywords: [
      "date difference", "days between", "duration", "business days",
      "weekdays", "deadline", "countdown",
    ],
    popular: true,
    related: ["age", "percentage", "bmi"],
  },
];

export function getCalc(slug: string): CalcMeta | undefined {
  return CALCULATORS.find((c) => c.slug === slug);
}

export function calcsByCategory(id: CategoryId): CalcMeta[] {
  return CALCULATORS.filter((c) => c.category === id);
}

export function getRelated(calc: CalcMeta): CalcMeta[] {
  return calc.related
    .map((s) => getCalc(s))
    .filter((c): c is CalcMeta => Boolean(c));
}

/* ------------------------------------------------------------------ */
/* Unified search (calculators + universities + key pages)             */
/* ------------------------------------------------------------------ */

export type SearchKind = "calculator" | "university" | "page";

export interface SearchHit {
  kind: SearchKind;
  /** Title shown in the results list. */
  title: string;
  /** Category / country line shown under the title. */
  context: string;
  description: string;
  path: string;
}

const PAGES: (SearchHit & { keywords: string[] })[] = [
  {
    kind: "page",
    title: "University GPA Calculator",
    context: "Education",
    description: "GPA calculators with university-specific grading scales and country guides.",
    path: "/gpa-calculator",
    keywords: ["university gpa", "college gpa", "university", "harvard", "mit", "oxford", "riphah", "punjab", "engineering gpa", "semester gpa"],
  },
  {
    kind: "page",
    title: "All Universities",
    context: "Education",
    description: "Browse GPA calculators by university and by country.",
    path: "/gpa-calculator/universities",
    keywords: ["universities", "university list", "browse universities", "university gpa"],
  },
];

function score(texts: { text: string; weight: number }[], q: string): number {
  let best = 0;
  for (const { text, weight } of texts) {
    const t = text.toLowerCase();
    if (t === q) best = Math.max(best, weight + 30);
    else if (t.startsWith(q)) best = Math.max(best, weight + 15);
    else if (t.includes(q)) best = Math.max(best, weight);
  }
  return best;
}

/** Instant, weighted client-side search across the whole calculator platform. */
export function searchSite(query: string, limit = 8): SearchHit[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const hits: { hit: SearchHit; s: number }[] = [];

  for (const calc of CALCULATORS) {
    const s = score(
      [
        { text: calc.name, weight: 100 },
        { text: calc.short, weight: 30 },
        { text: getCategory(calc.category).name, weight: 20 },
        ...calc.keywords.map((k) => ({ text: k, weight: 60 })),
      ],
      q
    );
    if (s > 0) {
      hits.push({
        hit: {
          kind: "calculator",
          title: calc.name,
          context: getCategory(calc.category).name,
          description: calc.short,
          path: calcPath(calc.slug),
        },
        s: s + (calc.popular ? 3 : 0),
      });
    }
  }

  for (const u of UNIVERSITIES as University[]) {
    const s = score(
      [
        { text: u.name, weight: 95 },
        ...(u.shortName ? [{ text: u.shortName, weight: 95 }] : []),
        ...u.aliases.map((a) => ({ text: a, weight: 90 })),
      ],
      q
    );
    if (s > 0) {
      hits.push({
        hit: {
          kind: "university",
          title: `${u.shortName ?? u.name} GPA Calculator`,
          context: "University",
          description: `GPA calculator for ${u.name}.`,
          path: `/gpa-calculator/${u.slug}`,
        },
        s,
      });
    }
  }

  for (const p of PAGES) {
    const s = score(
      [
        { text: p.title, weight: 80 },
        ...p.keywords.map((k) => ({ text: k, weight: 55 })),
      ],
      q
    );
    if (s > 0) hits.push({ hit: p, s });
  }

  return hits
    .sort((a, b) => b.s - a.s)
    .slice(0, limit)
    .map((h) => h.hit);
}
