import * as React from "react";
import Link from "next/link";
import { GraduationCap } from "lucide-react";
import {
  Breadcrumb,
  FaqList,
  RelatedCalcs,
  Section,
  StepsList,
} from "@/components/calc-ui";
import { AdPlaceholder } from "@/components/ad-placeholder";
import { JsonLd, breadcrumbJsonLd, faqJsonLd, webAppJsonLd, type Crumb } from "@/lib/seo";
import { getCategory, type CalcMeta } from "@/lib/calc-meta";
import type { CalcContent } from "@/lib/calc-content-a";
import { href } from "@/lib/routes";

interface CalculatorPageProps {
  meta: CalcMeta;
  /** One-sentence intro shown under the H1, above the calculator. */
  intro: string;
  content: CalcContent;
  /** The interactive calculator (client component). */
  children: React.ReactNode;
  /** Extra JSON-LD objects. */
  extraJsonLd?: object[];
  /** Extra content rendered before the FAQ. */
  beforeFaq?: React.ReactNode;
}

/**
 * Shared SEO template for every calculator page:
 * breadcrumb → H1 + intro → calculator → ad → what-is → how-to → formula →
 * example → [extra] → ad → FAQ → related → ad.
 * The calculator appears near the top — no wall of text before it.
 */
export function CalculatorPage({ meta, intro, content, children, extraJsonLd = [], beforeFaq }: CalculatorPageProps) {
  const cat = getCategory(meta.category);
  const crumbs: Crumb[] = [
    { name: "Home", path: "/" },
    { name: cat.name, path: href.category(cat.id) },
    { name: meta.name, path: href.calc(meta.slug) },
  ];

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <JsonLd data={webAppJsonLd(meta.name, intro, href.calc(meta.slug))} />
      <JsonLd data={faqJsonLd(content.faqs)} />
      {extraJsonLd.map((d, i) => (
        <JsonLd key={i} data={d} />
      ))}

      <Breadcrumb items={crumbs.map((c) => ({ label: c.name, to: c.path }))} />

      <header className="mb-7">
        <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">{meta.name}</h1>
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-muted-foreground sm:text-base">{intro}</p>
      </header>

      {children}

      <AdPlaceholder slot={`calc-${meta.slug}-below`} className="mt-8" />

      <div className="mt-10 space-y-10">
        <Section title={`What is a ${meta.name.replace(" Calculator", "")} Calculator?`}>{content.whatIs}</Section>

        <Section title="How to use this calculator">
          <StepsList steps={content.howTo} />
        </Section>

        <Section title="Formula">{content.formula}</Section>

        <Section title="Example">{content.example}</Section>

        {beforeFaq}

        <Section title="Frequently Asked Questions">
          <FaqList faqs={content.faqs} />
        </Section>

        {meta.category === "education" && (
          <aside className="flex flex-col items-start gap-3 rounded-2xl border border-emerald-500/25 bg-emerald-500/[0.07] p-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                <GraduationCap className="size-5" aria-hidden />
              </span>
              <div>
                <p className="font-semibold text-foreground">Looking for your university&apos;s GPA system?</p>
                <p className="text-sm text-muted-foreground">
                  Browse verified grading scales and country guidance in our University GPA section.
                </p>
              </div>
            </div>
            <Link
              href={href.gpaHub}
              className="inline-flex h-11 shrink-0 items-center gap-1.5 rounded-xl bg-emerald-600 px-5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 focus-visible:ring-offset-background dark:bg-emerald-500 dark:hover:bg-emerald-600"
            >
              University GPA
            </Link>
          </aside>
        )}

        <RelatedCalcs slug={meta.slug} />
      </div>

      <AdPlaceholder slot={`calc-${meta.slug}-bottom`} className="mt-10" />
    </div>
  );
}
