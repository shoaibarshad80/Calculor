import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Building2, ExternalLink, Globe2, MapPin, ShieldCheck } from "lucide-react";
import { Breadcrumb, FaqList, RelatedCalcs, Section } from "@/components/calc-ui";
import { UniversityGpaCalc } from "@/components/calcs-edu";
import { AdPlaceholder } from "@/components/ad-placeholder";
import { JsonLd, breadcrumbJsonLd, faqJsonLd, pageMetadata, webAppJsonLd, type Crumb } from "@/lib/seo";
import { href } from "@/lib/routes";
import { GRADE_SCALES, defaultScaleForCountry, getScale } from "@/lib/grade-scales";
import {
  COUNTRIES,
  type Country,
  UNIVERSITIES,
  getCountry,
  getUniversity,
  universitiesByCountry,
  universityPath,
  type University,
} from "@/lib/universities";

/* ------------------------------------------------------------------ */
/* Static params + metadata                                            */
/* ------------------------------------------------------------------ */

export function generateStaticParams() {
  return [
    ...COUNTRIES.map((c) => ({ slug: c.slug })),
    ...UNIVERSITIES.map((u) => ({ slug: u.slug })),
  ];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const country = getCountry(slug);
  if (country) {
    const uniCount = universitiesByCountry(country.slug).length;
    return pageMetadata({
      title: `${country.name} GPA Calculator — University Grading Guide`,
      description: `Calculate your GPA in ${country.name}: free credit-hour GPA calculator plus a guide to how grading works at ${uniCount > 0 ? `${uniCount} listed universities` : "universities"} in ${country.name}.`,
      path: `/gpa-calculator/${country.slug}`,
      ogTitle: `${country.name} GPA Calculator`,
    });
  }
  const uni = getUniversity(slug);
  if (uni) {
    const verified = Boolean(uni.scaleId);
    return pageMetadata({
      title: `${uni.name} GPA Calculator — ${verified ? "Verified Grading Scale" : "Calculate Your GPA"}`,
      description: verified
        ? `Calculate your GPA at ${uni.name} with its verified grading scale (${getScale(uni.scaleId!)?.name}). Credit hours, live grade points and mobile-friendly course cards.`
        : `Free GPA calculator for ${uni.name} students. Select your grading scale manually — we show only verified university grading systems, and say so honestly.`,
      path: universityPath(uni),
      // No verified scale → keep the page out of the index (thin-page policy).
      index: verified,
      ogTitle: `${uni.name} GPA Calculator`,
    });
  }
  return {};
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default async function GpaSlugPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const country = getCountry(slug);
  const uni = getUniversity(slug);
  if (!country && !uni) notFound();

  if (country) return <CountryPage country={country} />;
  return <UniversityPage university={uni!} />;
}

/* ------------------------------------------------------------------ */
/* Country page                                                        */
/* ------------------------------------------------------------------ */

function CountryPage({ country }: { country: Country }) {
  const unis = universitiesByCountry(country.slug);
  const defaultScale = defaultScaleForCountry(country.slug);
  const crumbs: Crumb[] = [
    { name: "Home", path: "/" },
    { name: "Education", path: href.category("education") },
    { name: "GPA Calculator", path: href.gpaHub },
    { name: country.name, path: `/gpa-calculator/${country.slug}` },
  ];

  const faqs = [
    {
      q: `How is GPA calculated in ${country.name}?`,
      a: `GPA is a credit-weighted average: multiply each course's grade points by its credit hours, add the results and divide by total credits. The exact grade-point table used for each grade varies between institutions in ${country.name}, which is why the calculator lets you pick a scale.`,
    },
    {
      q: `Which grading scale should I pick for ${country.name}?`,
      a: defaultScale
        ? `The ${defaultScale.name} is pre-selected below as a common framework in ${country.name}. If your university publishes its own table, switch scales in the calculator and follow your handbook instead.`
        : `Start with the standard 4.0 scale pre-selected below, then switch to your university's own table if it publishes one — the scale dropdown supports every scale we host.`,
    },
    {
      q: `Do all universities in ${country.name} use the same scale?`,
      a: "No — and that is exactly why we never assume one. Where a university's official grading table has been verified, its page says so with the source; otherwise it offers manual scale selection so your numbers follow your handbook, not our guess.",
    },
  ];

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <JsonLd data={webAppJsonLd(`${country.name} GPA Calculator`, `Calculate your GPA in ${country.name}.`, `/gpa-calculator/${country.slug}`)} />
      <JsonLd data={faqJsonLd(faqs)} />

      <Breadcrumb items={crumbs.map((c) => ({ label: c.name, to: c.path }))} />

      <header className="mb-7">
        <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
          GPA Calculator for {country.name}
        </h1>
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-muted-foreground sm:text-base">
          Calculate your semester GPA, understand how grading works in {country.name}, and find{" "}
          {unis.length > 0 ? `our ${unis.length} listed ${unis.length === 1 ? "university" : "universities"}` : "university guidance"} below.
        </p>
      </header>

      {/* Grading in this country */}
      <section aria-labelledby="grading-heading" className="mb-8 rounded-3xl border border-border bg-card p-5 shadow-sm sm:p-6">
        <h2 id="grading-heading" className="flex items-center gap-2 text-base font-bold text-foreground sm:text-lg">
          <Globe2 className="size-5 text-emerald-600 dark:text-emerald-400" aria-hidden />
          How grading works in {country.name}
        </h2>
        <p className="mt-2 text-[15px] leading-relaxed text-foreground/75">{country.gradingNote}</p>
        {defaultScale && (
          <p className="mt-3 rounded-xl bg-emerald-500/[0.07] px-3.5 py-2.5 text-sm text-foreground/80">
            The calculator below comes pre-loaded with the <strong className="font-semibold">{defaultScale.name}</strong> — a common framework in {country.name}.
          </p>
        )}
      </section>

      {/* The calculator */}
      <UniversityGpaCalc initialScaleId={defaultScale?.id ?? "us-4.0"} />

      <AdPlaceholder slot={`gpa-country-${country.slug}-below`} className="mt-8" />

      {/* Universities in this country */}
      <div className="mt-10 space-y-10">
        <Section title={`Universities in ${country.name}`}>
          {unis.length > 0 ? (
            <>
              <p>
                Each university page explains its grading status honestly and puts a working GPA
                calculator at the top — no hunting through menus.
              </p>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {unis.map((u) => {
                  const scale = u.scaleId ? getScale(u.scaleId) : undefined;
                  return (
                    <li key={u.slug} className="min-w-0">
                      <Link
                        href={universityPath(u)}
                        className="group flex h-full min-w-0 items-center gap-3 rounded-2xl border border-border bg-card p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:border-emerald-500/40 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                      >
                        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                          <Building2 className="size-5" aria-hidden />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm font-bold text-foreground/90 group-hover:text-emerald-600 dark:group-hover:text-emerald-400">
                            {u.name} GPA Calculator
                          </span>
                          <span className="block truncate text-xs text-muted-foreground">
                            {scale ? `Verified scale: ${scale.name}` : "Manual scale selection"}
                          </span>
                        </span>
                        <ArrowRight className="size-4 shrink-0 text-muted-foreground/50 transition-transform group-hover:translate-x-0.5" aria-hidden />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </>
          ) : (
            <p>
              We haven&apos;t listed universities for {country.name} yet — the database grows
              carefully rather than quickly. Meanwhile, the calculator above follows whichever
              scale your institution publishes.
            </p>
          )}
        </Section>

        <Section title="How to use the GPA calculator">
          <p>
            Add one row per course, enter the credit hours and the grade (or marks) you received,
            and the GPA updates live. Choose the grading scale from the dropdown — every scale page
            documents where its grade points come from, so you can trust what you are calculating
            with.
          </p>
        </Section>

        <Section title="Frequently Asked Questions">
          <FaqList faqs={faqs} />
        </Section>

        <RelatedCalcs slug="gpa" />
      </div>

      <AdPlaceholder slot={`gpa-country-${country.slug}-bottom`} className="mt-10" />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* University page                                                     */
/* ------------------------------------------------------------------ */

function UniversityPage({ university: u }: { university: University }) {
  const country = getCountry(u.country)!;
  const scale = u.scaleId ? getScale(u.scaleId) : undefined;
  const crumbs: Crumb[] = [
    { name: "Home", path: "/" },
    { name: "Education", path: href.category("education") },
    { name: "GPA Calculator", path: href.gpaHub },
    { name: u.name, path: universityPath(u) },
  ];
  const siblings = universitiesByCountry(u.country).filter((x) => x.slug !== u.slug);

  const faqs = [
    {
      q: `What grading scale does ${u.name} use?`,
      a: scale
        ? `${u.name} uses the ${scale.name}. The grade-point table on this page was verified from ${scale.source} on ${scale.lastVerified}.${scale.note ? ` Note: ${scale.note}` : ""}`
        : `We don't currently have a verified grading scale for ${u.name}. Rather than guessing, this page lets you select your grading scale manually — check your university handbook or ask your registrar for the official table.`,
    },
    {
      q: `How is GPA calculated at ${u.name}?`,
      a: `GPA follows the standard credit-weighted formula: multiply each course's grade points by its credit hours, add those quality points across your courses, then divide by total credit hours. The calculator above does this automatically and shows the per-course grade points so you can check it by hand.`,
    },
    {
      q: `Is this calculator affiliated with ${u.name}?`,
      a: `No — ${u.name} does not endorse this tool. It is an independent calculator that follows publicly documented grading rules${scale ? ` verified from ${scale.source}` : " where they can be verified"}. Always confirm official figures with the university's own offices.`,
    },
  ];

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      {scale && (
        <JsonLd data={webAppJsonLd(`${u.name} GPA Calculator`, `Calculate your GPA at ${u.name} with the ${scale.name}.`, universityPath(u))} />
      )}
      <JsonLd data={faqJsonLd(faqs)} />

      <Breadcrumb items={crumbs.map((c) => ({ label: c.name, to: c.path }))} />

      <header className="mb-7">
        <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
          {u.name} GPA Calculator
        </h1>
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-muted-foreground sm:text-base">
          {scale
            ? `Calculate your ${u.shortName ?? u.name} GPA on the ${scale.name} — verified from the official source, with live grade points for every course.`
            : `A free GPA calculator for ${u.shortName ?? u.name} students, with manual grading-scale selection and live per-course grade points.`}
        </p>
      </header>

      {/* University profile */}
      <div className="mb-6 flex flex-wrap items-center gap-2 text-sm">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3.5 py-1.5 text-foreground/80">
          <MapPin className="size-3.5 text-muted-foreground" aria-hidden />
          {u.city ? `${u.city}, ` : ""}{country.name}
        </span>
        {u.website && (
          <a
            href={u.website}
            target="_blank"
            rel="noopener noreferrer nofollow"
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3.5 py-1.5 font-medium text-emerald-700 transition-colors hover:bg-emerald-500/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:text-emerald-400"
          >
            Official website
            <ExternalLink className="size-3.5" aria-hidden />
          </a>
        )}
        {scale ? (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 font-semibold text-emerald-700 dark:text-emerald-400">
            <ShieldCheck className="size-3.5" aria-hidden />
            Verified scale
          </span>
        ) : (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/40 bg-amber-500/10 px-3.5 py-1.5 font-semibold text-amber-700 dark:text-amber-400">
            Manual scale selection
          </span>
        )}
      </div>

      {/* The calculator */}
      <UniversityGpaCalc university={u} lockScale={Boolean(u.scaleId)} initialScaleId="us-4.0" />

      <AdPlaceholder slot={`uni-${u.slug}-below`} className="mt-8" />

      <div className="mt-10 space-y-10">
        <Section title={`GPA at ${u.shortName ?? u.name}, explained`}>
          {scale ? (
            <>
              <p>
                This page implements the <strong className="font-semibold text-foreground">{scale.name}</strong>, so the
                grade points behind every letter match what {u.shortName ?? u.name} officially
                uses. Pick your scale knowledge with confidence: the table was checked against{" "}
                {scale.source} on {scale.lastVerified}, and the source is cited here so you can
                verify it yourself.
              </p>
              <p>
                Enter each course with its credit hours and the grade you received or expect. The
                calculator multiplies grade points by credit hours per course, totals your quality
                points and divides by total credits — the same arithmetic your transcript office
                performs. Use the Copy result button to save a plain-text summary for advising
                appointments or applications.
              </p>
            </>
          ) : (
            <>
              <p>
                {u.note ??
                  `Universities publish grading rules in different places — handbooks, senate regulations, registrar pages — and tables differ even between schools in the same country. We will only show a grading scale for ${u.shortName ?? u.name} once it can be verified from an official source.`}
              </p>
              <p>
                In the meantime, the calculator above works with any scale: pick the one from your
                handbook (letter-based, percentage-based or a 10-point framework), enter your
                credit hours and grades, and your GPA updates live. The math is identical across
                scales — only the grade-point table changes.
              </p>
            </>
          )}
        </Section>

        <Section title="How to use this calculator">
          <p>
            One row per course: type the course name (optional), its credit hours, and your grade
            on the selected scale. The Grade Points column updates instantly, and your GPA,
            total credits and total grade points recalculate live — press Calculate to validate
            everything at once, or Reset to start a fresh semester.
          </p>
        </Section>

        <Section title="Frequently Asked Questions">
          <FaqList faqs={faqs} />
        </Section>

        {siblings.length > 0 && (
          <Section title={`More universities in ${country.name}`}>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {siblings.map((s) => (
                <li key={s.slug} className="min-w-0">
                  <Link
                    href={universityPath(s)}
                    className="group flex min-w-0 items-center gap-3 rounded-2xl border border-border bg-card p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:border-emerald-500/40 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                  >
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                      <Building2 className="size-5" aria-hidden />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-bold text-foreground/90 group-hover:text-emerald-600 dark:group-hover:text-emerald-400">
                        {s.name} GPA Calculator
                      </span>
                      <span className="block truncate text-xs text-muted-foreground">
                        {s.scaleId ? "Verified scale" : "Manual scale selection"}
                      </span>
                    </span>
                    <ArrowRight className="size-4 shrink-0 text-muted-foreground/50 transition-transform group-hover:translate-x-0.5" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </Section>
        )}

        <RelatedCalcs slug="gpa" />
      </div>

      <AdPlaceholder slot={`uni-${u.slug}-bottom`} className="mt-10" />
    </div>
  );
}
