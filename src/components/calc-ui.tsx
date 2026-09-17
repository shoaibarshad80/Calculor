"use client";

import * as React from "react";
import Link from "next/link";
import { ChevronRight, CircleAlert, Equal, Info, RotateCcw, Sparkles } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { CATEGORIES, calcPath, type CalcMeta, getCategory, getRelated, getCalc } from "@/lib/calc-meta";
import { href } from "@/lib/routes";

/* ------------------------------------------------------------------ */
/* Route helpers                                                       */
/* ------------------------------------------------------------------ */

export { href };

export { Link };

/* ------------------------------------------------------------------ */
/* Form primitives                                                     */
/* ------------------------------------------------------------------ */

const inputBase =
  "h-12 w-full rounded-xl border border-border bg-card px-4 text-base text-foreground shadow-sm transition-colors placeholder:text-muted-foreground/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/40 focus-visible:border-emerald-500 disabled:cursor-not-allowed disabled:opacity-50";

export function Field({
  label,
  htmlFor,
  hint,
  error,
  children,
}: {
  label: string;
  htmlFor: string;
  hint?: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={htmlFor} className="block text-sm font-medium text-foreground/90">
        {label}
      </label>
      {children}
      {hint && !error && <p className="text-xs text-muted-foreground">{hint}</p>}
      {error && (
        <p id={`${htmlFor}-error`} role="alert" className="flex items-center gap-1 text-xs font-medium text-red-600 dark:text-red-400">
          <CircleAlert className="size-3.5 shrink-0" aria-hidden />
          {error}
        </p>
      )}
    </div>
  );
}

export function NumInput({
  id,
  value,
  onChange,
  placeholder,
  suffix,
  invalid,
  describedBy,
  inputMode = "decimal",
  step,
  min,
  max,
}: {
  id: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  suffix?: string;
  invalid?: boolean;
  describedBy?: string;
  inputMode?: "decimal" | "numeric";
  step?: number;
  min?: number;
  max?: number;
}) {
  return (
    <div className="relative">
      <input
        id={id}
        type="number"
        inputMode={inputMode}
        step={step}
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
        className={`${inputBase} ${suffix ? "pr-14" : ""} ${invalid ? "border-red-400 focus-visible:border-red-500 focus-visible:ring-red-500/30 dark:border-red-500/60" : ""}`}
      />
      {suffix && (
        <span className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-sm font-medium text-muted-foreground/80">
          {suffix}
        </span>
      )}
    </div>
  );
}

export function DateInput({
  id,
  value,
  onChange,
  invalid,
  describedBy,
}: {
  id: string;
  value: string;
  onChange: (v: string) => void;
  invalid?: boolean;
  describedBy?: string;
}) {
  return (
    <input
      id={id}
      type="date"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      aria-invalid={invalid || undefined}
      aria-describedby={describedBy}
      className={`${inputBase} [color-scheme:light] dark:[color-scheme:dark] ${invalid ? "border-red-400 focus-visible:border-red-500 focus-visible:ring-red-500/30 dark:border-red-500/60" : ""}`}
    />
  );
}

export function TextInput({
  id,
  value,
  onChange,
  placeholder,
  type = "text",
  invalid,
  describedBy,
}: {
  id: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
  invalid?: boolean;
  describedBy?: string;
}) {
  return (
    <input
      id={id}
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      aria-invalid={invalid || undefined}
      aria-describedby={describedBy}
      className={`${inputBase} ${invalid ? "border-red-400 focus-visible:border-red-500 focus-visible:ring-red-500/30 dark:border-red-500/60" : ""}`}
    />
  );
}

export function SelectInput({
  id,
  value,
  onChange,
  options,
  invalid,
  describedBy,
  disabled,
}: {
  id: string;
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
  invalid?: boolean;
  describedBy?: string;
  disabled?: boolean;
}) {
  return (
    <div className="relative">
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
        disabled={disabled}
        className={`${inputBase} appearance-none pr-10 ${invalid ? "border-red-400 dark:border-red-500/60" : ""} ${disabled ? "cursor-not-allowed opacity-70" : ""}`}
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      <svg
        className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground/80"
        viewBox="0 0 20 20"
        fill="currentColor"
        aria-hidden
      >
        <path
          fillRule="evenodd"
          d="M5.23 7.21a.75.75 0 011.06.02L10 11.06l3.71-3.83a.75.75 0 111.08 1.04l-4.25 4.39a.75.75 0 01-1.08 0L5.21 8.27a.75.75 0 01.02-1.06z"
          clipRule="evenodd"
        />
      </svg>
    </div>
  );
}

/** Segmented control for small option sets (modes, units, scales). */
export function ModePills({
  legend,
  options,
  value,
  onChange,
  name,
}: {
  legend: string;
  options: { value: string; label: string }[];
  value: string;
  onChange: (v: string) => void;
  name: string;
}) {
  return (
    <fieldset>
      <legend className="mb-1.5 text-sm font-medium text-foreground/90">{legend}</legend>
      <div role="radiogroup" aria-label={legend} className="flex flex-wrap gap-2">
        {options.map((o) => {
          const active = o.value === value;
          return (
            <button
              key={o.value}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => onChange(o.value)}
              className={`min-h-11 min-w-max flex-1 rounded-xl border px-4 py-2.5 text-center text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/50 active:scale-[0.97] sm:flex-none sm:px-5 ${
                active
                  ? "border-emerald-600 bg-gradient-to-b from-emerald-500 to-emerald-600 text-white shadow-md shadow-emerald-600/25 dark:border-emerald-500"
                  : "border-border bg-card text-foreground/75 hover:border-emerald-500/50 hover:text-emerald-600 dark:hover:text-emerald-400"
              }`}
            >
              {o.label}
            </button>
          );
        })}
      </div>
      <input type="hidden" name={name} value={value} />
    </fieldset>
  );
}

/* ------------------------------------------------------------------ */
/* Buttons & results                                                   */
/* ------------------------------------------------------------------ */

export function ActionButtons({ onReset }: { onReset: () => void }) {
  return (
    <div className="flex flex-col gap-3 pt-1 sm:flex-row">
      <button
        type="submit"
        className="inline-flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-b from-emerald-500 to-emerald-600 px-6 text-base font-bold text-white shadow-lg shadow-emerald-600/25 transition-all hover:shadow-xl hover:shadow-emerald-600/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.97] sm:h-[52px] sm:w-auto sm:flex-1 dark:from-emerald-500 dark:to-emerald-600 dark:focus-visible:ring-emerald-500"
      >
        <Equal className="size-5" aria-hidden />
        Calculate
      </button>
      <button
        type="button"
        onClick={onReset}
        className="inline-flex h-14 w-full items-center justify-center gap-2 rounded-2xl border border-border bg-card px-6 text-base font-semibold text-foreground/85 shadow-sm transition-all hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.97] sm:h-[52px] sm:w-auto"
      >
        <RotateCcw className="size-4" aria-hidden />
        Reset
      </button>
    </div>
  );
}

export function ResultPanel({
  children,
  emptyHint,
}: {
  children: React.ReactNode;
  emptyHint: string;
}) {
  const has = children !== null && children !== undefined;
  return (
    <div
      role="status"
      aria-live="polite"
      className={`flex min-w-0 flex-col rounded-2xl border p-5 sm:p-6 lg:col-span-2 ${
        has ? "animate-pop-in border-emerald-500/25 bg-emerald-500/[0.06]" : "border-dashed border-border bg-muted/40"
      }`}
    >
      {has ? (
        children
      ) : (
        <div className="flex flex-1 flex-col items-center justify-center gap-2 py-10 text-center">
          <div className="flex size-11 items-center justify-center rounded-full bg-card shadow-sm ring-1 ring-border">
            <Sparkles className="icon-pulse-soft size-5 text-muted-foreground/70" aria-hidden />
          </div>
          <p className="max-w-[220px] text-sm text-muted-foreground">{emptyHint}</p>
        </div>
      )}
    </div>
  );
}

export function ResultMain({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="border-b border-emerald-500/20 pb-4">
      <p className="text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">{label}</p>
      <p className="mt-1 break-words text-3xl font-bold tracking-tight text-foreground sm:text-4xl">{value}</p>
      {sub && <p className="mt-1 text-sm text-muted-foreground">{sub}</p>}
    </div>
  );
}

export function ResultRows({ rows }: { rows: { label: string; value: string; strong?: boolean }[] }) {
  return (
    <dl className="grid gap-y-3 pt-4">
      {rows.map((r) => (
        <div key={r.label} className="flex items-baseline justify-between gap-3">
          <dt className="text-sm text-foreground/75">{r.label}</dt>
          <dd className={`text-right font-semibold ${r.strong ? "text-lg text-foreground" : "text-[15px] text-foreground/90"}`}>
            {r.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function ResultNote({ children }: { children: React.ReactNode }) {
  return (
    <p className="mt-4 flex items-start gap-1.5 rounded-lg bg-emerald-500/[0.07] px-3 py-2 text-xs leading-relaxed text-muted-foreground">
      <Info className="mt-0.5 size-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden />
      {children}
    </p>
  );
}

/* ------------------------------------------------------------------ */
/* Calculator card shell                                               */
/* ------------------------------------------------------------------ */

export function CalcFormCard({ children }: { children: React.ReactNode }) {
  return (
    <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-xl shadow-slate-900/[0.04] dark:shadow-black/20">
      <div className="h-1.5 w-full bg-gradient-to-r from-emerald-500 via-emerald-400 to-teal-400" aria-hidden />
      <div className="grid gap-6 p-4 sm:p-6 lg:grid-cols-5 lg:gap-8 lg:p-8">{children}</div>
    </div>
  );
}

export function CalcInputs({ children, onCalc }: { children: React.ReactNode; onCalc: () => void }) {
  return (
    <form
      className="min-w-0 space-y-5 lg:col-span-3"
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        onCalc();
      }}
    >
      {children}
    </form>
  );
}

/* ------------------------------------------------------------------ */
/* Content sections                                                    */
/* ------------------------------------------------------------------ */

export function Section({ title, children, id }: { title: string; children: React.ReactNode; id?: string }) {
  return (
    <section id={id} className="scroll-mt-24">
      <h2 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">{title}</h2>
      <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-foreground/75">{children}</div>
    </section>
  );
}

export function StepsList({ steps }: { steps: string[] }) {
  return (
    <ol className="mt-1 space-y-3">
      {steps.map((s, i) => (
        <li key={i} className="flex items-start gap-3">
          <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-xs font-bold text-emerald-600 dark:text-emerald-400">
            {i + 1}
          </span>
          <span className="text-[15px] leading-relaxed text-foreground/75">{s}</span>
        </li>
      ))}
    </ol>
  );
}

export function FormulaBox({ children, caption }: { children: React.ReactNode; caption?: string }) {
  return (
    <figure className="my-2 max-w-full overflow-x-auto rounded-xl border border-border bg-muted/50 px-4 py-3.5 sm:px-5">
      <div className="whitespace-nowrap text-center font-mono text-[13px] font-medium text-foreground/90 sm:text-sm">
        {children}
      </div>
      {caption && <figcaption className="mt-2 text-center text-xs text-muted-foreground">{caption}</figcaption>}
    </figure>
  );
}

export function ExampleCard({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/[0.07] p-4 text-[15px] leading-relaxed text-foreground/85 sm:p-5">
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* FAQ                                                                 */
/* ------------------------------------------------------------------ */

export interface FaqItem {
  q: string;
  a: string;
}

export function FaqList({ faqs }: { faqs: FaqItem[] }) {
  return (
    <Accordion type="single" collapsible className="mt-1 space-y-3">
      {faqs.map((f, i) => (
        <AccordionItem
          key={i}
          value={`faq-${i}`}
          className="rounded-xl border border-border bg-card px-4 shadow-sm data-[state=open]:border-emerald-500/30 sm:px-5"
        >
          <AccordionTrigger className="py-4 text-left text-[15px] font-semibold text-foreground/90 hover:no-underline hover:text-emerald-600 dark:hover:text-emerald-400">
            {f.q}
          </AccordionTrigger>
          <AccordionContent className="pb-4 text-sm leading-relaxed text-foreground/75">
            {f.a}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

/* ------------------------------------------------------------------ */
/* Related calculators                                                 */
/* ------------------------------------------------------------------ */

export function RelatedCalcs({ slug }: { slug: string }) {
  const current = getCalc(slug)!;
  const related = getRelated(current);
  return (
    <section>
      <h2 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">Related Calculators</h2>
      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {related.map((c) => {
          const Icon = c.icon;
          const cat = getCategory(c.category);
          return (
            <Link
              key={c.slug}
              href={href.calc(c.slug)}
              className="group flex min-w-0 items-center gap-3 rounded-2xl border border-border bg-card p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:border-emerald-500/40 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
            >
              <span className={`flex size-10 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 motion-safe:group-hover:-rotate-6 motion-safe:group-hover:scale-110 ${cat.chip}`}>
                <Icon className="size-5" aria-hidden />
              </span>
              <span className="min-w-0">
                <span className="block truncate text-sm font-semibold text-foreground/90 group-hover:text-emerald-600 dark:group-hover:text-emerald-400">
                  {c.name}
                </span>
                <span className="block truncate text-xs text-muted-foreground">{cat.name}</span>
              </span>
              <ChevronRight className="ml-auto size-4 shrink-0 text-muted-foreground/60 transition-transform group-hover:translate-x-0.5 group-hover:text-emerald-500" aria-hidden />
            </Link>
          );
        })}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Breadcrumb                                                          */
/* ------------------------------------------------------------------ */

export function Breadcrumb({ items }: { items: { label: string; to?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground">
        {items.map((item, i) => (
          <li key={i} className="flex items-center gap-1.5">
            {i > 0 && <ChevronRight className="size-3.5 text-muted-foreground/50" aria-hidden />}
            {item.to ? (
              <Link
                href={item.to}
                className="rounded px-0.5 hover:text-emerald-600 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:hover:text-emerald-400"
              >
                {item.label}
              </Link>
            ) : (
              <span className="px-0.5 font-medium text-foreground/85" aria-current="page">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/* ------------------------------------------------------------------ */
/* Calculator cards (for grids)                                        */
/* ------------------------------------------------------------------ */

export function CalcCard({ slug }: { slug: string }) {
  const calc = getCalc(slug)!;
  const Icon = calc.icon;
  const cat = getCategory(calc.category);
  return (
    <Link
      href={href.calc(calc.slug)}
      className="group flex min-w-0 flex-col rounded-2xl border border-border bg-card p-5 shadow-sm transition-all hover:-translate-y-1 hover:border-emerald-500/40 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
    >
      <div className="flex items-center justify-between">
        <span className={`flex size-11 items-center justify-center rounded-xl transition-transform duration-300 motion-safe:group-hover:-rotate-6 motion-safe:group-hover:scale-110 ${cat.chip}`}>
          <Icon className="size-5.5" aria-hidden />
        </span>
        <span className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${cat.badge}`}>
          {cat.name}
        </span>
      </div>
      <h3 className="mt-3.5 text-[15px] font-bold text-foreground group-hover:text-emerald-600 sm:text-base dark:group-hover:text-emerald-400">
        {calc.name}
      </h3>
      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{calc.short}</p>
      <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-emerald-600 dark:text-emerald-400">
        Use calculator
        <ChevronRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
      </span>
    </Link>
  );
}

/** Compact card for 2-column mobile grids. */
export function MiniCalcCard({ slug }: { slug: string }) {
  const calc = getCalc(slug)!;
  const Icon = calc.icon;
  const cat = getCategory(calc.category);
  return (
    <Link
      href={href.calc(calc.slug)}
      className="group flex min-w-0 flex-col rounded-2xl border border-border bg-card p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:border-emerald-500/40 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
    >
      <span className={`flex size-10 items-center justify-center rounded-xl transition-transform duration-300 motion-safe:group-hover:-rotate-6 motion-safe:group-hover:scale-110 ${cat.chip}`}>
        <Icon className="size-5" aria-hidden />
      </span>
      <h3 className="mt-2.5 truncate text-sm font-bold text-foreground group-hover:text-emerald-600 sm:text-[15px] dark:group-hover:text-emerald-400">
        {calc.name}
      </h3>
      <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted-foreground">{calc.short}</p>
    </Link>
  );
}

export function CategoryCard({ id, count }: { id: string; count: number }) {
  const cat = getCategory(id as (typeof CATEGORIES)[number]["id"]);
  const Icon = cat.icon;
  return (
    <Link
      href={href.category(cat.id)}
      className="group flex h-full min-w-0 flex-col rounded-2xl border border-border bg-card p-4 shadow-sm transition-all hover:-translate-y-1 hover:border-emerald-500/40 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 sm:p-6"
    >
      <span className={`flex size-10 items-center justify-center rounded-xl transition-transform duration-300 motion-safe:group-hover:-rotate-6 motion-safe:group-hover:scale-110 ${cat.chip} sm:size-12 sm:rounded-2xl`}>
        <Icon className="size-5 sm:size-6" aria-hidden />
      </span>
      <h3 className="mt-3 truncate text-base font-bold text-foreground group-hover:text-emerald-600 sm:mt-4 sm:text-lg dark:group-hover:text-emerald-400">{cat.name}</h3>
      <p className="mt-1 line-clamp-2 flex-1 text-xs leading-relaxed text-muted-foreground sm:line-clamp-none sm:text-sm">{cat.description}</p>
      <span className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 sm:mt-4 sm:text-sm dark:text-emerald-400">
        {count} calculator{count > 1 ? "s" : ""}
        <ChevronRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
      </span>
    </Link>
  );
}
