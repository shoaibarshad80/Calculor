"use client";

import * as React from "react";
import { CalendarCheck2, ChevronRight, Clock3, Mail, MapPin, SearchX, ShieldCheck, Sparkles } from "lucide-react";
import {
  Breadcrumb,
  CalcCard,
  CategoryCard,
  ExampleCard,
  FaqList,
  FormulaBox,
  href,
  RelatedCalcs,
  Section,
  StepsList,
  TextInput,
  Field,
} from "@/components/calc-ui";
import { CATEGORIES, CALCULATORS, calcsByCategory, getCategory, getCalc } from "@/lib/calc-meta";
import type { CalcContent } from "@/lib/calc-content-a";
import { ageContent, bmiContent, emiContent, gpaContent, percentageContent } from "@/lib/calc-content-a";
import {
  cgpaContent,
  compoundInterestContent,
  dateDifferenceContent,
  discountContent,
  salaryContent,
} from "@/lib/calc-content-b";
import { AgeCalc, EmiCalc, PercentageCalc } from "@/components/calcs-a";
import { BmiCalc, CgpaCalc, GpaCalc } from "@/components/calcs-b";
import { CompoundCalc, DateDiffCalc, DiscountCalc, SalaryCalc } from "@/components/calcs-c";
import { toast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

/* ------------------------------------------------------------------ */
/* Calculator registry wiring                                          */
/* ------------------------------------------------------------------ */

const CALC_COMPONENTS: Record<string, React.ComponentType> = {
  percentage: PercentageCalc,
  age: AgeCalc,
  emi: EmiCalc,
  bmi: BmiCalc,
  gpa: GpaCalc,
  cgpa: CgpaCalc,
  "compound-interest": CompoundCalc,
  discount: DiscountCalc,
  salary: SalaryCalc,
  "date-difference": DateDiffCalc,
};

const CONTENT: Record<string, CalcContent> = {
  percentage: percentageContent,
  age: ageContent,
  emi: emiContent,
  bmi: bmiContent,
  gpa: gpaContent,
  cgpa: cgpaContent,
  "compound-interest": compoundInterestContent,
  discount: discountContent,
  salary: salaryContent,
  "date-difference": dateDifferenceContent,
};

const WHAT_IS_TITLE: Record<string, string> = {
  percentage: "What is a Percentage Calculator?",
  age: "What is an Age Calculator?",
  emi: "What is an EMI / Loan Calculator?",
  bmi: "What is a BMI Calculator?",
  gpa: "What is a GPA Calculator?",
  cgpa: "What is a CGPA Calculator?",
  "compound-interest": "What is a Compound Interest Calculator?",
  discount: "What is a Discount Calculator?",
  salary: "What is a Salary Calculator?",
  "date-difference": "What is a Date Difference Calculator?",
};

/* ------------------------------------------------------------------ */
/* Calculator detail page                                              */
/* ------------------------------------------------------------------ */

export function CalculatorDetailPage({ slug }: { slug: string }) {
  const calc = getCalc(slug);
  if (!calc) return <NotFoundPage />;

  const Icon = calc.icon;
  const cat = getCategory(calc.category);
  const Comp = CALC_COMPONENTS[slug];
  const content = CONTENT[slug];
  const faqLd = content
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: content.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }
    : null;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-10">
      <Breadcrumb
        items={[
          { label: "Home", to: href.home },
          { label: "Calculators", to: href.calculators },
          { label: calc.name },
        ]}
      />

      <div className="mb-7 flex items-start gap-4">
        <span className={`flex size-[52px] shrink-0 items-center justify-center rounded-2xl ${cat.chip}`}>
          <Icon className="size-[26px]" aria-hidden />
        </span>
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
            {calc.name}
          </h1>
          <p className="mt-1.5 max-w-2xl text-[15px] text-slate-500 sm:text-base">{calc.short}</p>
        </div>
      </div>

      {Comp && <Comp />}

      {content && (
        <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-3 lg:gap-14">
          <div className="min-w-0 space-y-11 lg:col-span-2">
            <Section title={WHAT_IS_TITLE[slug] ?? `What is the ${calc.name}?`}>
              {content.whatIs}
            </Section>
            <Section title="How to Use">
              <StepsList steps={content.howTo} />
            </Section>
            <Section title="Formula">{content.formula}</Section>
            <Section title="Example">{content.example}</Section>
          </div>
          <aside className="lg:col-span-1">
            <div className="lg:sticky lg:top-24">
              <Section title="Frequently Asked Questions">
                <FaqList faqs={content.faqs} />
              </Section>
            </div>
          </aside>
        </div>
      )}

      <div className="mt-12 lg:mt-16">
        <RelatedCalcs current={calc} />
      </div>

      {faqLd && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* All calculators page                                                */
/* ------------------------------------------------------------------ */

export function AllCalculatorsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-12">
      <Breadcrumb items={[{ label: "Home", to: href.home }, { label: "All Calculators" }]} />
      <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
        All Calculators
      </h1>
      <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-slate-500 sm:text-base">
        Every CalcHub tool in one place — {CALCULATORS.length} free calculators for math, finance,
        education, health and date & time. Pick one and get an instant, accurate answer.
      </p>

      <div className="mt-10 space-y-12">
        {CATEGORIES.map((cat) => {
          const calcs = calcsByCategory(cat.id);
          if (calcs.length === 0) return null;
          const Icon = cat.icon;
          return (
            <section key={cat.id} aria-labelledby={`cat-${cat.id}`}>
              <div className="mb-5 flex items-center gap-3">
                <span className={`flex size-10 items-center justify-center rounded-xl ${cat.chip}`}>
                  <Icon className="size-5" aria-hidden />
                </span>
                <div>
                  <h2 id={`cat-${cat.id}`} className="text-xl font-bold tracking-tight text-slate-900">
                    {cat.name}
                  </h2>
                  <p className="text-sm text-slate-500">{cat.tagline}</p>
                </div>
                <a
                  href={href.category(cat.id)}
                  className="ml-auto hidden items-center gap-1 text-sm font-semibold text-emerald-700 hover:text-emerald-800 sm:inline-flex"
                >
                  View category
                  <ChevronRight className="size-4" aria-hidden />
                </a>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {calcs.map((c) => (
                  <CalcCard key={c.slug} calc={c} />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Category page                                                       */
/* ------------------------------------------------------------------ */

export function CategoryPage({ id }: { id: string }) {
  const cat = CATEGORIES.find((c) => c.id === id);
  if (!cat) return <NotFoundPage />;
  const calcs = calcsByCategory(cat.id);
  const Icon = cat.icon;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-12">
      <Breadcrumb
        items={[{ label: "Home", to: href.home }, { label: "Calculators", to: href.calculators }, { label: cat.name }]}
      />
      <div className="flex items-start gap-4">
        <span className={`flex size-[56px] shrink-0 items-center justify-center rounded-2xl ${cat.chip}`}>
          <Icon className="size-7" aria-hidden />
        </span>
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            {cat.name} Calculators
          </h1>
          <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-slate-500 sm:text-base">
            {cat.description}
          </p>
        </div>
      </div>

      <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {calcs.map((c) => (
          <CalcCard key={c.slug} calc={c} />
        ))}
      </div>

      <div className="mt-14">
        <h2 className="text-xl font-bold tracking-tight text-slate-900">Explore other categories</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.filter((c) => c.id !== cat.id).map((c) => (
            <CategoryCard key={c.id} cat={c} count={calcsByCategory(c.id).length} />
          ))}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* About page                                                          */
/* ------------------------------------------------------------------ */

export function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:py-12">
      <Breadcrumb items={[{ label: "Home", to: href.home }, { label: "About" }]} />
      <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
        About CalcHub
      </h1>
      <p className="mt-3 text-lg leading-relaxed text-slate-600">
        CalcHub is a collection of free online calculators built for real, everyday questions — how
        much is 20% off, what will my loan really cost, how old exactly am I, what does my salary
        look like after deductions.
      </p>

      <div className="mt-10 space-y-11">
        <Section title="Our mission">
          <p>
            We believe quick answers shouldn't require apps, accounts or ads jumping in your face.
            Every calculator on CalcHub is designed around three principles: it must be{" "}
            <strong className="font-semibold text-slate-800">instant</strong>, it must be{" "}
            <strong className="font-semibold text-slate-800">accurate</strong>, and it must work
            beautifully on any device. We strip away everything that doesn't help you get from
            question to answer faster.
          </p>
          <p>
            The collection covers the calculations people actually search for — percentages, loan
            EMIs, compound growth, grades, body metrics, salaries and dates — rather than the
            hundred-button scientific tools most of us never open. Each tool ships with plain-language
            explanations of the formula behind it, worked examples and FAQs, so you don't just get a
            number, you get understanding.
          </p>
        </Section>

        <Section title="How it works — privacy by design">
          <p>
            Every calculation on CalcHub runs <strong className="font-semibold text-slate-800">entirely
            in your browser</strong> using JavaScript. Nothing you type is ever sent to a server,
            stored in a database, or used for tracking. You could disconnect from the internet after
            loading the page and every calculator would still work. That's a deliberate choice: your
            salary, loan details and health numbers are yours alone.
          </p>
        </Section>

        <Section title="Accuracy you can verify">
          <p>
            We use the same industry-standard formulas the professionals use — the reducing-balance
            amortization formula banks use for EMIs, the WHO's official BMI categories, the standard
            credit-weighted GPA/CGPA formulas, and true calendar arithmetic for age and date
            differences. Every calculator page documents its formula and shows a worked example, so
            you can always verify the math by hand.
          </p>
          <p>
            That said, calculators are guides, not gospel. Tax rules, loan terms and university
            policies vary, so treat results as accurate estimates and confirm important decisions
            with a qualified professional.
          </p>
        </Section>

        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { icon: Sparkles, title: "10 focused tools", text: "Covering the calculations people use daily." },
            { icon: ShieldCheck, title: "100% private", text: "All math runs locally in your browser." },
            { icon: Clock3, title: "Instant results", text: "No loading, no servers, no waiting." },
          ].map((f) => (
            <div key={f.title} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <span className="flex size-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                <f.icon className="size-5" aria-hidden />
              </span>
              <h3 className="mt-3 font-bold text-slate-900">{f.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-500">{f.text}</p>
            </div>
          ))}
        </div>

        <div className="rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 p-7 text-center sm:p-9">
          <h2 className="text-xl font-bold text-white sm:text-2xl">Ready to crunch some numbers?</h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-emerald-50">
            Try any of our 10 free calculators — no sign-up, no downloads, no limits.
          </p>
          <a
            href={href.calculators}
            className="mt-5 inline-flex h-11 items-center justify-center rounded-xl bg-white px-6 text-sm font-semibold text-emerald-700 shadow transition-all hover:bg-emerald-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-emerald-600"
          >
            Browse all calculators
          </a>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Contact page                                                        */
/* ------------------------------------------------------------------ */

export function ContactPage() {
  const [form, setForm] = React.useState({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = React.useState<Record<string, string>>({});
  const [sent, setSent] = React.useState(false);

  const set = (k: keyof typeof form) => (v: string) => {
    setForm((f) => ({ ...f, [k]: v }));
    setErrors((e) => ({ ...e, [k]: "" }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (form.name.trim().length < 2) errs.name = "Please enter your name (at least 2 characters).";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) errs.email = "Please enter a valid email address.";
    if (form.subject.trim().length < 3) errs.subject = "Please add a short subject.";
    if (form.message.trim().length < 10) errs.message = "Please write a message of at least 10 characters.";
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setSent(true);
    toast({
      title: "Message sent successfully",
      description: `Thanks ${form.name.trim()}! We'll get back to you within 1–2 business days.`,
    });
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:py-12">
      <Breadcrumb items={[{ label: "Home", to: href.home }, { label: "Contact" }]} />
      <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">Contact Us</h1>
      <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-slate-600 sm:text-base">
        Found a bug, spotted a wrong result, or want to suggest a new calculator? We read every
        message and your feedback directly shapes which tools we build next.
      </p>

      <div className="mt-9 grid gap-8 lg:grid-cols-5">
        <form onSubmit={handleSubmit} noValidate className="space-y-5 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7 lg:col-span-3">
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Your name" htmlFor="ct-name" error={errors.name}>
              <TextInput id="ct-name" value={form.name} onChange={set("name")} placeholder="e.g. Alex Morgan" invalid={!!errors.name} describedBy="ct-name-error" />
            </Field>
            <Field label="Email address" htmlFor="ct-email" error={errors.email}>
              <TextInput id="ct-email" type="email" value={form.email} onChange={set("email")} placeholder="you@example.com" invalid={!!errors.email} describedBy="ct-email-error" />
            </Field>
          </div>
          <Field label="Subject" htmlFor="ct-subject" error={errors.subject}>
            <TextInput id="ct-subject" value={form.subject} onChange={set("subject")} placeholder="e.g. Wrong EMI result / New calculator idea" invalid={!!errors.subject} describedBy="ct-subject-error" />
          </Field>
          <Field label="Message" htmlFor="ct-message" error={errors.message}>
            <Textarea
              id="ct-message"
              value={form.message}
              onChange={(e) => set("message")(e.target.value)}
              placeholder="Tell us what's on your mind — the more detail, the better."
              aria-invalid={!!errors.message}
              aria-describedby="ct-message-error"
              className="min-h-32 rounded-xl border-slate-200 shadow-sm text-[15px] focus-visible:border-emerald-500 focus-visible:ring-emerald-500/40"
            />
          </Field>
          <Button type="submit" className="h-12 w-full rounded-xl bg-emerald-600 text-base font-semibold hover:bg-emerald-700 sm:w-auto sm:px-8">
            <Mail className="size-4.5" aria-hidden />
            Send message
          </Button>
          {sent && (
            <p role="status" className="flex items-center gap-2 rounded-xl bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
              <CalendarCheck2 className="size-4 shrink-0" aria-hidden />
              Your message has been noted. We usually reply within 1–2 business days.
            </p>
          )}
        </form>

        <div className="space-y-4 lg:col-span-2">
          {[
            { icon: Mail, title: "Email", text: "hello@calchub.example — for everything from bugs to partnership ideas." },
            { icon: Clock3, title: "Response time", text: "We aim to answer every message within 1–2 business days." },
            { icon: MapPin, title: "Remote team", text: "CalcHub is built by a fully remote team across time zones." },
          ].map((c) => (
            <div key={c.title} className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                <c.icon className="size-5" aria-hidden />
              </span>
              <div>
                <h2 className="font-bold text-slate-900">{c.title}</h2>
                <p className="mt-1 text-sm leading-relaxed text-slate-500">{c.text}</p>
              </div>
            </div>
          ))}
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-5 text-sm leading-relaxed text-slate-600">
            <strong className="font-semibold text-slate-800">Reporting a calculation issue?</strong>{" "}
            Include the calculator name, the exact inputs you used, and the result you expected — it
            helps us fix things fast.
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Not found                                                           */
/* ------------------------------------------------------------------ */

export function NotFoundPage() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center px-4 py-24 text-center sm:px-6">
        <span className="flex size-[52px] shrink-0 items-center justify-center rounded-2xl bg-amber-100 text-amber-600">
          <SearchX className="size-7" aria-hidden />
        </span>
      <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-slate-900">Page not found</h1>
      <p className="mt-3 max-w-md text-[15px] leading-relaxed text-slate-500">
        We couldn't find that page or calculator. It may have moved — browse the full collection to
        find what you need.
      </p>
      <a
        href={href.calculators}
        className="mt-7 inline-flex h-12 items-center justify-center rounded-xl bg-emerald-600 px-7 text-base font-semibold text-white shadow-sm transition-all hover:bg-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
      >
        Browse all calculators
      </a>
    </div>
  );
}
