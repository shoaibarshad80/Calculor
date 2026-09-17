import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  BadgeCheck,
  CalendarDays,
  ChevronRight,
  DollarSign,
  GraduationCap,
  HeartPulse,
  Lock,
  Percent,
  Sigma,
  Smartphone,
  Sparkles,
  Zap,
} from "lucide-react";
import { calcsByCategory, calcPath, getCalc, getCategory } from "@/lib/calc-meta";
import { href } from "@/lib/routes";
import { COUNTRIES, UNIVERSITIES, countryPath, universityPath } from "@/lib/universities";
import { UniversitySearch } from "@/components/university-search";
import { AdPlaceholder } from "@/components/ad-placeholder";
import { CategoryCard, FaqList } from "@/components/calc-ui";
import { CalculatorSearch } from "@/components/site-chrome";
import { Reveal } from "@/components/reveal";
import { JsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Free Online Calculators for Everyday Life",
  description:
    "Calculate percentages, GPA, loans, BMI, age, salary, interest and more with our free and easy-to-use online calculators. Fast, accurate and mobile-friendly.",
  path: "/",
  ogTitle: `${SITE.name} — Free Online Calculators`,
});

/* ------------------------------------------------------------------ */
/* Hero illustration — lightweight inline SVG (no external image)      */
/* ------------------------------------------------------------------ */

function HeroIllustration() {
  return (
    <svg
      viewBox="0 0 480 420"
      role="img"
      aria-labelledby="hero-illu-title"
      className="mx-auto w-full max-w-[230px] sm:max-w-[320px] lg:max-w-[460px]"
    >
      <title id="hero-illu-title">Illustration of a calculator surrounded by maths and finance symbols</title>
      {/* soft background */}
      <circle cx="240" cy="215" r="185" fill="currentColor" className="text-emerald-500/[0.07]" />
      <circle cx="240" cy="215" r="140" fill="currentColor" className="text-emerald-500/[0.08]" />

      {/* calculator body */}
      <g transform="rotate(-6 240 215)">
        <rect x="150" y="105" width="180" height="240" rx="24" className="fill-card" stroke="currentColor" strokeWidth="2.5" />
        <rect x="150" y="105" width="180" height="240" rx="24" fill="none" stroke="currentColor" strokeWidth="2.5" />
        {/* screen */}
        <rect x="170" y="128" width="140" height="52" rx="12" className="fill-emerald-500/10" stroke="currentColor" strokeWidth="0" />
        <text x="296" y="163" textAnchor="end" fontSize="26" fontWeight="700" className="fill-emerald-600 dark:fill-emerald-400" fontFamily="var(--font-geist-mono), ui-monospace, monospace">
          1,250.00
        </text>
        {/* buttons */}
        {[0, 1, 2, 3].map((row) =>
          [0, 1, 2].map((col) => {
            const isAccent = row === 0 && col === 2;
            return (
              <rect
                key={`${row}-${col}`}
                x={172 + col * 46}
                y={200 + row * 34}
                width="36"
                height="24"
                rx="8"
                className={isAccent ? "fill-emerald-500" : "fill-emerald-500/15"}
              />
            );
          })
        )}
        <rect x="172" y="336" width="82" height="24" rx="8" className="fill-emerald-500/15" />
        <rect x="264" y="336" width="36" height="24" rx="8" className="fill-emerald-500" />
      </g>

      {/* floating symbol chips */}
      <g className="float-a">
        <rect x="60" y="90" width="58" height="58" rx="16" className="fill-violet-500/15" />
        <text x="89" y="130" textAnchor="middle" fontSize="30" fontWeight="700" className="fill-violet-600 dark:fill-violet-300">%</text>
      </g>
      <g className="float-b">
        <rect x="368" y="120" width="58" height="58" rx="16" className="fill-amber-400/25" />
        <text x="397" y="160" textAnchor="middle" fontSize="30" fontWeight="700" className="fill-amber-600 dark:fill-amber-300">$</text>
      </g>
      <g className="float-c">
        <rect x="72" y="286" width="58" height="58" rx="16" className="fill-teal-500/15" />
        <text x="101" y="326" textAnchor="middle" fontSize="26" fontWeight="700" className="fill-teal-600 dark:fill-teal-300">π</text>
      </g>
      <g className="float-d">
        <rect x="356" y="268" width="66" height="58" rx="16" className="fill-rose-500/15" />
        <text x="389" y="308" textAnchor="middle" fontSize="26" fontWeight="700" className="fill-rose-600 dark:fill-rose-300">GPA</text>
      </g>

      {/* sparkles */}
      <path d="M330 60l6 14 14 6-14 6-6 14-6-14-14-6 14-6z" className="fill-emerald-500/40" />
      <path d="M96 210l4.5 10.5L111 225l-10.5 4.5L96 240l-4.5-10.5L81 225l10.5-4.5z" className="fill-amber-500/40" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Popular calculator card (spec: icon, name, desc, Calculate →)       */
/* ------------------------------------------------------------------ */

function PopularCalcCard({ slug }: { slug: string }) {
  const calc = getCalc(slug)!;
  const Icon = calc.icon;
  const cat = getCategory(calc.category);
  return (
    <Link
      href={href.calc(calc.slug)}
      className="group flex h-full min-w-0 flex-col rounded-2xl border border-border bg-card p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:border-emerald-500/40 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 sm:p-5"
    >
      <span className={`flex size-10 items-center justify-center rounded-xl transition-transform duration-300 motion-safe:group-hover:-rotate-6 motion-safe:group-hover:scale-110 ${cat.chip} sm:size-11`}>
        <Icon className="size-5 sm:size-5.5" aria-hidden />
      </span>
      <h3 className="mt-2.5 truncate text-sm font-bold text-foreground group-hover:text-emerald-600 sm:mt-3 sm:text-[15px] dark:group-hover:text-emerald-400">
        {calc.name}
      </h3>
      <p className="mt-1 line-clamp-2 hidden flex-1 text-sm leading-relaxed text-muted-foreground sm:block">{calc.short}</p>
      <span className="mt-2 inline-flex items-center gap-1 text-[13px] font-semibold text-emerald-600 sm:mt-3 sm:text-sm dark:text-emerald-400">
        Calculate
        <ChevronRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
      </span>
    </Link>
  );
}

/* ------------------------------------------------------------------ */
/* Homepage FAQ                                                        */
/* ------------------------------------------------------------------ */

const HOME_FAQS = [
  {
    q: "Are these calculators really free?",
    a: "Yes — every calculator on CalcHub is completely free to use, with no sign-up, no email requirement and no usage limits. The site is supported by unobtrusive advertising, which is why ads never sit inside a calculator or cover any button.",
  },
  {
    q: "Do you store the numbers I enter?",
    a: "No. Every calculation runs locally in your browser with client-side JavaScript. Nothing you type is sent to a server, saved to a database or shared with anyone — close the tab and it is gone.",
  },
  {
    q: "How accurate are the results?",
    a: "Each calculator implements the standard published formula for its domain — the reducing-balance EMI formula banks use, the WHO BMI categories, credit-weighted GPA math, and so on. Every formula page shows the exact equation used so you can verify the logic yourself.",
  },
  {
    q: "What is the University GPA Calculator?",
    a: "It is a dedicated section for university-specific grading. Universities with a grading scale verified from an official source get their own tailored calculator; universities without a verified scale say so honestly and let you select a scale manually instead of guessing.",
  },
  {
    q: "Do the calculators work on mobile phones?",
    a: "Yes — the whole site is built mobile-first. Forms use numeric keyboards on phones, the GPA course table becomes easy-to-tap cards on small screens, and nothing requires horizontal scrolling, even on a 320px display.",
  },
  {
    q: "Can I request a new calculator?",
    a: "Absolutely. The platform is designed to grow — new calculators slot into a shared architecture. If you need a calculator we do not have yet, send us a note via the Contact page and we will consider adding it.",
  },
];

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

const POPULAR_SLUGS = [
  "percentage", "age", "emi", "bmi",
  "gpa", "cgpa", "compound-interest", "discount",
  "salary", "date-difference",
];

const FEATURED_SLUGS = ["discount", "percentage", "age", "bmi"];

const UNI_CHIPS = ["harvard-university", "massachusetts-institute-of-technology", "university-of-oxford", "riphah-international-university", "university-of-punjab"];

export default function HomePage() {
  return (
    <>
      <JsonLd data={faqJsonLd(HOME_FAQS)} />

      {/* ---------------------------------------------------------- Hero */}
      <section className="relative overflow-hidden border-b border-border/60 bg-gradient-to-b from-emerald-500/[0.05] to-transparent">
        {/* background picture + readability overlay */}
        <div className="absolute inset-0" aria-hidden>
          <Image
            src="/hero-bg.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-80 dark:opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/55 via-background/40 to-background dark:from-background/70 dark:via-background/55 dark:to-background" />
        </div>
        {/* texture + soft glows on top of the picture */}
        <div className="dot-grid pointer-events-none absolute inset-0" aria-hidden />
        <div className="pointer-events-none absolute -top-24 right-[-60px] size-72 rounded-full bg-emerald-500/10 blur-3xl" aria-hidden />
        <div className="pointer-events-none absolute -bottom-28 left-[-70px] size-72 rounded-full bg-teal-500/10 blur-3xl" aria-hidden />

        <div className="relative mx-auto grid max-w-6xl items-center gap-5 px-4 pb-8 pt-8 sm:px-6 sm:pb-12 sm:pt-14 lg:grid-cols-2 lg:gap-12 lg:pb-16 lg:pt-20">
          <div className="text-center lg:text-left">
            <Reveal>
              <p className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-[11px] font-bold uppercase tracking-widest text-emerald-700 sm:px-3.5 sm:text-xs dark:text-emerald-400">
                <Sparkles className="size-3.5" aria-hidden />
                Free · Fast · Easy to use
              </p>
            </Reveal>
            <Reveal delay={70}>
              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-foreground sm:mt-5 sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]">
                Free Online Calculators
              </h1>
            </Reveal>
            <Reveal delay={140}>
              <p className="mx-auto mt-3 max-w-xl text-[15px] leading-relaxed text-muted-foreground sm:mt-4 sm:text-lg lg:mx-0">
                Calculate percentages, GPA, loans, BMI, age, salary, interest and more with our
                free and easy-to-use online calculators.
              </p>
            </Reveal>
            <Reveal delay={210}>
              <div className="mx-auto mt-5 flex max-w-sm flex-col items-stretch gap-2.5 sm:mt-7 sm:max-w-none sm:flex-row sm:justify-center sm:gap-3 lg:mx-0 lg:justify-start">
                <Link
                  href={href.calculators}
                  className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-b from-emerald-500 to-emerald-600 px-7 text-base font-bold text-white shadow-lg shadow-emerald-600/30 transition-all hover:shadow-xl hover:shadow-emerald-600/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.97] dark:from-emerald-500 dark:to-emerald-600 sm:w-auto"
                >
                  Explore Calculators
                  <ArrowRight className="size-4.5 transition-transform duration-200 group-hover:translate-x-1" aria-hidden />
                </Link>
                <Link
                  href="#popular"
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-2xl border border-border bg-card/90 px-7 text-base font-semibold text-foreground/85 shadow-sm backdrop-blur-sm transition-all hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.97] sm:w-auto"
                >
                  Popular Calculators
                </Link>
              </div>
            </Reveal>
            {/* Animated icon chips — mobile only (illustration is desktop-only) */}
            <Reveal delay={280}>
              <div className="mt-6 flex items-center justify-center gap-2 sm:hidden" aria-hidden>
                <span className="float-a flex size-10 -rotate-6 items-center justify-center rounded-2xl border border-violet-500/25 bg-violet-500/10 text-violet-600 shadow-sm dark:text-violet-300">
                  <Percent className="size-5" />
                </span>
                <span className="float-b flex size-10 rotate-3 items-center justify-center rounded-2xl border border-amber-500/30 bg-amber-500/10 text-amber-600 shadow-sm dark:text-amber-300">
                  <DollarSign className="size-5" />
                </span>
                <span className="float-c flex size-10 -rotate-2 items-center justify-center rounded-2xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-600 shadow-sm dark:text-emerald-300">
                  <GraduationCap className="size-5" />
                </span>
                <span className="float-d flex size-10 rotate-6 items-center justify-center rounded-2xl border border-rose-500/25 bg-rose-500/10 text-rose-600 shadow-sm dark:text-rose-300">
                  <HeartPulse className="size-5" />
                </span>
                <span className="float-a flex size-10 rotate-2 items-center justify-center rounded-2xl border border-sky-500/25 bg-sky-500/10 text-sky-600 shadow-sm dark:text-sky-300">
                  <CalendarDays className="size-5" />
                </span>
                <span className="float-b flex size-10 -rotate-3 items-center justify-center rounded-2xl border border-teal-500/25 bg-teal-500/10 text-teal-600 shadow-sm dark:text-teal-300">
                  <Sigma className="size-5" />
                </span>
              </div>
            </Reveal>
          </div>
          <Reveal delay={160} className="order-first hidden min-w-0 sm:block lg:order-none">
            <HeroIllustration />
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------- Search section */}
      <section aria-labelledby="search-heading" className="mx-auto w-full max-w-6xl px-4 pt-8 sm:px-6 sm:pt-10">
        <div className="relative overflow-hidden rounded-3xl border border-border bg-card px-4 py-6 shadow-sm sm:px-8 sm:py-8">
          <div className="dot-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden />
          <div className="pointer-events-none absolute -top-16 right-[-40px] size-48 rounded-full bg-emerald-500/10 blur-3xl" aria-hidden />
          <div className="pointer-events-none absolute -bottom-16 left-[-40px] size-48 rounded-full bg-teal-500/10 blur-3xl" aria-hidden />
          <div className="relative mx-auto max-w-2xl text-center">
            <CalculatorSearchSection />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <AdPlaceholder slot="home-below-hero" />
      </div>

      {/* ---------------------------------------------- Popular section */}
      <section id="popular" aria-labelledby="popular-heading" className="mx-auto w-full max-w-6xl scroll-mt-20 px-4 py-10 sm:px-6 sm:py-12">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 id="popular-heading" className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
              Popular Calculators
            </h2>
            <p className="mt-2 max-w-2xl text-[15px] text-muted-foreground">
              The ten tools people reach for most — from percentages and loans to GPA and BMI.
            </p>
          </div>
          <Link href={href.calculators} className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-emerald-600 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:text-emerald-400">
            All calculators
            <ChevronRight className="size-4" aria-hidden />
          </Link>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
          {POPULAR_SLUGS.map((slug, i) => (
            <Reveal key={slug} delay={i * 40} className="min-w-0">
              <PopularCalcCard slug={slug} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* ------------------------------------------------- Categories */}
      <section aria-labelledby="categories-heading" className="border-y border-border/60 bg-muted/30">
        <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
          <h2 id="categories-heading" className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
            Calculator Categories
          </h2>
          <p className="mt-2 max-w-2xl text-[15px] text-muted-foreground">
            Six tidy collections instead of one endless list — find the tool that fits the job.
          </p>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
            {["math", "finance", "education", "health", "datetime", "everyday"].map((id, i) => (
              <Reveal key={id} delay={i * 50} className="min-w-0">
                <CategoryCard id={id} count={calcsByCategory(id as Parameters<typeof calcsByCategory>[0]).length} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------- Featured / Everyday */}
      <section aria-labelledby="featured-heading" className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 id="featured-heading" className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
              Everyday Essentials
            </h2>
            <p className="mt-2 max-w-2xl text-[15px] text-muted-foreground">
              Quick answers for daily life — sale prices, tips, birthdays and health checks.
            </p>
          </div>
          <Link href={href.category("everyday")} className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-emerald-600 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:text-emerald-400">
            Everyday category
            <ChevronRight className="size-4" aria-hidden />
          </Link>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {FEATURED_SLUGS.map((slug, i) => (
            <Reveal key={slug} delay={i * 40} className="min-w-0">
              <PopularCalcCard slug={slug} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------------------------------------- University GPA section */}
      <section aria-labelledby="uni-heading" className="relative border-y border-border/60 bg-gradient-to-b from-emerald-500/[0.06] to-transparent">
        <div className="dot-grid pointer-events-none absolute inset-0 opacity-70" aria-hidden />
        <div className="relative mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-14">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-widest text-emerald-700 dark:text-emerald-400">
              <GraduationCap className="size-3.5" aria-hidden />
              University GPA Calculators
            </p>
            <h2 id="uni-heading" className="mt-4 text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
              GPA calculators that speak your university&apos;s language
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
              Search your university to calculate GPA with the right grading scale. Where a scale is
              verified from an official source, we tailor the calculator to it — and where it is
              not, we say so honestly instead of guessing.
            </p>
          </Reveal>

          <Reveal delay={100}>
            <div className="mt-7">
              <UniversitySearch id="home-uni-search" />
            </div>
          </Reveal>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            {UNI_CHIPS.map((slug) => {
              const u = UNIVERSITIES.find((x) => x.slug === slug);
              if (!u) return null;
              return (
                <Link
                  key={slug}
                  href={universityPath(u)}
                  className="inline-flex min-h-10 items-center rounded-full border border-border bg-card px-4 text-sm font-semibold text-foreground/80 shadow-sm transition-colors hover:border-emerald-500/40 hover:text-emerald-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:hover:text-emerald-400"
                >
                  {u.shortName ?? u.name}
                </Link>
              );
            })}
            <Link
              href={href.universities}
              className="inline-flex min-h-10 items-center gap-1 rounded-full bg-emerald-600 px-4 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 dark:bg-emerald-500 dark:hover:bg-emerald-600"
            >
              Browse all universities
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {COUNTRIES.slice(0, 4).map((c, i) => (
              <Reveal key={c.slug} delay={i * 45} className="min-w-0">
                <Link
                  href={countryPath(c)}
                  className="group flex h-full items-center justify-between gap-3 rounded-2xl border border-border bg-card p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:border-emerald-500/40 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                >
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-bold text-foreground/90 group-hover:text-emerald-600 dark:group-hover:text-emerald-400">
                      GPA in {c.name}
                    </span>
                    <span className="block truncate text-xs text-muted-foreground">Country grading guide</span>
                  </span>
                  <ChevronRight className="size-4 shrink-0 text-muted-foreground/50 transition-transform group-hover:translate-x-0.5" aria-hidden />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-6">
        <AdPlaceholder slot="home-mid" />
      </div>

      {/* ------------------------------------------------------ Why us */}
      <section aria-labelledby="why-heading" className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
        <h2 id="why-heading" className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
          Why Use Our Calculators?
        </h2>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          {[
            {
              icon: Zap,
              title: "Instant & lightweight",
              body: "No loading spinners, no sign-up walls. Pages are served statically and every calculation happens in your browser in milliseconds.",
            },
            {
              icon: Lock,
              title: "Private by design",
              body: "Your numbers never leave your device. There is no account, no tracking of what you calculate, and nothing stored on a server.",
            },
            {
              icon: Smartphone,
              title: "Built for phones first",
              body: "Numeric keyboards, tap-friendly buttons and card-based course tables make every calculator comfortable from 320px to desktop.",
            },
            {
              icon: BadgeCheck,
              title: "Accurate & transparent",
              body: "Standard published formulas — from bank EMI math to WHO BMI bands — shown openly on every page so you can verify the logic.",
            },
          ].map((f, i) => (
            <Reveal key={f.title} delay={i * 55} className="min-w-0 h-full">
              <div className="h-full rounded-2xl border border-border bg-card p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:border-emerald-500/40 hover:shadow-md sm:p-5">
                <span className="flex size-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 transition-transform duration-300 motion-safe:group-hover:rotate-6 motion-safe:group-hover:scale-110 sm:size-11 dark:text-emerald-400">
                  <f.icon className="size-5 sm:size-5.5" aria-hidden />
                </span>
                <h3 className="mt-3 text-[15px] font-bold text-foreground sm:mt-3.5 sm:text-base">{f.title}</h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground sm:text-sm">{f.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ------------------------------------------------- SEO content */}
      <section aria-labelledby="about-content-heading" className="border-t border-border/60 bg-muted/30">
        <div className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6 sm:py-12">
          <h2 id="about-content-heading" className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
            Calculators for everything with a number in it
          </h2>
          <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-foreground/75">
            <p>
              Numbers are part of everyday decisions: is this discount actually a good deal, how
              much house can this salary afford, what will a semester of grades do to a GPA? {SITE.name}{" "}
              exists to answer questions like these in seconds, with tools that respect your time
              and your privacy. Every calculator pairs its input form with a short, genuinely
              useful explanation — the formula behind it, a worked example and answers to the
              questions people actually ask.
            </p>
            <p>
              The platform is organised to grow with you. Start from the{" "}
              <Link href={href.calculators} className="font-semibold text-emerald-600 hover:underline dark:text-emerald-400">full calculator index</Link>, browse a{" "}
              <Link href={href.category("finance")} className="font-semibold text-emerald-600 hover:underline dark:text-emerald-400">finance</Link> or{" "}
              <Link href={href.category("education")} className="font-semibold text-emerald-600 hover:underline dark:text-emerald-400">education</Link> category, or dive into the{" "}
              <Link href={href.gpaHub} className="font-semibold text-emerald-600 hover:underline dark:text-emerald-400">University GPA section</Link> for
              country guides and university-tailored grading scales. Related tools are linked at
              the bottom of every page, so moving from a loan payment to long-term savings takes
              one click, not a new search.
            </p>
            <p>
              Accuracy is treated as a feature, not an afterthought. The{" "}
              <Link href={href.calc("emi")} className="font-semibold text-emerald-600 hover:underline dark:text-emerald-400">EMI calculator</Link> uses the
              same reducing-balance formula banks publish; the{" "}
              <Link href={href.calc("bmi")} className="font-semibold text-emerald-600 hover:underline dark:text-emerald-400">BMI calculator</Link> follows WHO
              adult categories; and university GPA pages distinguish clearly between scales we have
              verified from official sources and those we have not. If something looks off, the{" "}
              <Link href={href.contact} className="font-semibold text-emerald-600 hover:underline dark:text-emerald-400">contact page</Link> is one click away.
            </p>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------- FAQ */}
      <section aria-labelledby="faq-heading" className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6 sm:py-12">
        <h2 id="faq-heading" className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
          Frequently Asked Questions
        </h2>
        <FaqList faqs={HOME_FAQS} />
      </section>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Server-side helpers used by the page                                */
/* ------------------------------------------------------------------ */

function CalculatorSearchSection() {
  return (
    <>
      <p className="text-xs font-semibold uppercase tracking-widest text-emerald-600 sm:text-sm dark:text-emerald-400">
        Find a calculator
      </p>
      <h2 id="search-heading" className="mt-1.5 text-lg font-bold tracking-tight text-foreground sm:text-xl">
        Search by name, category or university
      </h2>
      <div className="mt-4">
        <CalculatorSearch size="lg" id="home-search" placeholder="Search calculators… e.g. GPA, loan, BMI" />
      </div>
      <div className="mt-3.5 flex flex-wrap items-center justify-center gap-2">
        <span className="text-xs font-medium text-muted-foreground">Popular:</span>
        {["gpa", "emi", "bmi", "percentage", "age", "discount"].map((s) => {
          const c = getCalc(s);
          if (!c) return null;
          return (
            <Link
              key={s}
              href={calcPath(s)}
              className="inline-flex min-h-9 items-center rounded-full border border-border bg-card px-3.5 text-xs font-semibold text-foreground/75 shadow-sm transition-colors hover:border-emerald-500/40 hover:text-emerald-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:hover:text-emerald-400"
            >
              {c.name.replace(" Calculator", "")}
            </Link>
          );
        })}
      </div>
    </>
  );
}
