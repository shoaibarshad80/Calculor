import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ChevronRight, Globe2, ShieldCheck } from "lucide-react";
import {
  Breadcrumb,
  FaqList,
  RelatedCalcs,
  Section,
  StepsList,
} from "@/components/calc-ui";
import { UniversityGpaCalc } from "@/components/calcs-edu";
import { UniversitySearch } from "@/components/university-search";
import { AdPlaceholder } from "@/components/ad-placeholder";
import { JsonLd, breadcrumbJsonLd, faqJsonLd, pageMetadata, webAppJsonLd } from "@/lib/seo";
import { href } from "@/lib/routes";
import { GRADE_SCALES } from "@/lib/grade-scales";
import { COUNTRIES, UNIVERSITIES, countryPath } from "@/lib/universities";
import { gpaContent } from "@/lib/calc-content-a";
import { SITE } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "GPA Calculator — Calculate Your College & University GPA",
  description:
    "Use our free GPA calculator to calculate semester GPA using credit hours and grade points. Fast, simple and mobile-friendly — plus university-specific grading scales.",
  path: href.gpaHub,
  ogTitle: "GPA Calculator — College & University GPA",
});

const crumbs = [
  { label: "Home", to: "/" },
  { label: "Education", to: href.category("education") },
  { label: "GPA Calculator", to: href.gpaHub },
];

const EXTRA_FAQS = [
  {
    q: "Do you have a GPA calculator for my university?",
    a: "Possibly — search for your university in the box above or browse the university directory. Universities with a grading scale verified from an official source get a tailored calculator; the rest get an honest notice and manual scale selection, because we never invent grading systems.",
  },
  {
    q: "What does 'verified grading scale' mean?",
    a: "It means the grade-point table shown on the page was checked against a source we can name — a university registrar page, an official handbook, or the national framework the university follows — and the check date is displayed with the scale.",
  },
  {
    q: "Which universities have verified scales so far?",
    a: "The database starts small and grows carefully: MIT's 5.0 scale is verified from the MIT Registrar, and Indian universities can use the UGC 10-point framework. Check each university's page for its exact status and source.",
  },
];

export default function GpaHubPage() {
  const allFaqs = [...gpaContent.faqs, ...EXTRA_FAQS];

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
      <JsonLd data={breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Education", path: href.category("education") },
        { name: "GPA Calculator", path: href.gpaHub },
      ])} />
      <JsonLd data={webAppJsonLd("GPA Calculator", "Calculate your semester GPA with credit hours and grade points.", href.gpaHub)} />
      <JsonLd data={faqJsonLd(allFaqs)} />

      <Breadcrumb items={crumbs} />

      <header className="mb-7">
        <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">GPA Calculator</h1>
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-muted-foreground sm:text-base">
          Calculate your semester GPA with credit hours and grade points — or search for your
          university below to use a verified university-specific grading scale.
        </p>
      </header>

      {/* University search */}
      <section aria-labelledby="uni-search-heading" className="mb-8 rounded-3xl border border-border bg-card p-4 shadow-sm sm:p-6">
        <h2 id="uni-search-heading" className="text-base font-bold text-foreground sm:text-lg">
          Looking for your university&apos;s GPA calculator?
        </h2>
        <p className="mb-4 mt-1 text-sm text-muted-foreground">
          Search by name or abbreviation — e.g. Harvard, MIT, Oxford, Riphah, Punjab.
        </p>
        <UniversitySearch id="hub-uni-search" />
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-muted-foreground">
            {UNIVERSITIES.length} universities · {COUNTRIES.length} countries and growing
          </p>
          <Link href={href.universities} className="inline-flex min-h-10 items-center gap-1 text-sm font-semibold text-emerald-600 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:text-emerald-400">
            Browse all universities
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
      </section>

      {/* The calculator */}
      <UniversityGpaCalc initialScaleId="us-4.0" />

      <AdPlaceholder slot="gpa-hub-below" className="mt-8" />

      <div className="mt-10 space-y-10">
        <Section title="What is a GPA Calculator?">{gpaContent.whatIs}</Section>

        <Section title="How to use this calculator">
          <StepsList steps={gpaContent.howTo} />
        </Section>

        <Section title="Formula">{gpaContent.formula}</Section>

        <Section title="Example">{gpaContent.example}</Section>

        {/* Scales */}
        <Section title="Grading scales you can use here">
          <p>
            The calculator ships with a small set of scales whose grade points are publicly
            documented. Pick one in the calculator or read the full tables below.
          </p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {GRADE_SCALES.map((s) => (
              <div key={s.id} className="rounded-2xl border border-border bg-card p-5 shadow-sm">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-base font-bold text-foreground">{s.name}</h3>
                  <span className="shrink-0 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                    Max {s.max}
                  </span>
                </div>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {s.bands.map((b) => (
                    <li key={b.label} className="rounded-lg bg-muted/60 px-2.5 py-1 text-xs font-medium text-foreground/80">
                      {b.label} = {b.point}
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                  Source: {s.source} · verified {s.lastVerified}
                </p>
              </div>
            ))}
          </div>
        </Section>

        {/* University systems policy */}
        <Section title="University GPA systems">
          <p>
            Grade-point tables differ between universities — and between countries. That is why
            {` ${SITE.name}`} maintains a dedicated university section: for each university we either
            publish a scale <strong className="font-semibold text-foreground">verified from an official source</strong> (with the
            source and check date shown on the page) or we clearly say that no verified scale is
            available and let you select one manually. We never invent or approximate a
            university&apos;s grading rules.
          </p>
          <div className="mt-4 flex items-start gap-3 rounded-2xl border border-emerald-500/25 bg-emerald-500/[0.07] p-4 sm:p-5">
            <ShieldCheck className="mt-0.5 size-5 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden />
            <p className="text-sm leading-relaxed text-foreground/80">
              Where a university does not yet have a verified scale, you will see:{" "}
              <em>
                &ldquo;We don&apos;t currently have a verified grading scale for this university. Use
                our standard GPA calculator or select your grading scale manually.&rdquo;
              </em>{" "}
              — and the calculator below will simply follow whatever scale you pick.
            </p>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {COUNTRIES.map((c) => (
              <Link
                key={c.slug}
                href={countryPath(c)}
                className="group flex items-center justify-between gap-3 rounded-2xl border border-border bg-card p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:border-emerald-500/40 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
              >
                <span className="flex min-w-0 items-center gap-3">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                    <Globe2 className="size-4.5" aria-hidden />
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-bold text-foreground/90 group-hover:text-emerald-600 dark:group-hover:text-emerald-400">
                      GPA in {c.name}
                    </span>
                    <span className="block truncate text-xs text-muted-foreground">Country grading guide</span>
                  </span>
                </span>
                <ChevronRight className="size-4 shrink-0 text-muted-foreground/50 transition-transform group-hover:translate-x-0.5" aria-hidden />
              </Link>
            ))}
          </div>
        </Section>

        <Section title="GPA vs CGPA vs university GPA">
          <p>
            A semester GPA measures one term; your CGPA aggregates every semester so far, weighted
            by credits — that is what the <Link href={href.calc("cgpa")} className="font-semibold text-emerald-600 hover:underline dark:text-emerald-400">CGPA calculator</Link> is
            for. University GPA systems add another layer on top: the exact grade points behind
            each letter or percentage band. Keep all three straight and transcript conversations
            get much easier.
          </p>
        </Section>

        <AdPlaceholder slot="gpa-hub-mid" />

        <Section title="Frequently Asked Questions">
          <FaqList faqs={allFaqs} />
        </Section>

        <RelatedCalcs slug="gpa" />
      </div>

      <AdPlaceholder slot="gpa-hub-bottom" className="mt-10" />
    </div>
  );
}
