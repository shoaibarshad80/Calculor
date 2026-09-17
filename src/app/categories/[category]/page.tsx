import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, GraduationCap } from "lucide-react";
import { Breadcrumb, CalcCard, MiniCalcCard } from "@/components/calc-ui";
import { AdPlaceholder } from "@/components/ad-placeholder";
import { JsonLd, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { href } from "@/lib/routes";
import { CATEGORIES, calcsByCategory, getCategory, type CategoryId } from "@/lib/calc-meta";
import { UNIVERSITIES } from "@/lib/universities";
import { getScale } from "@/lib/grade-scales";

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ category: c.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }): Promise<Metadata> {
  const { category } = await params;
  const cat = getCategory(category as CategoryId);
  if (!cat) return {};
  const n = calcsByCategory(cat.id).length;
  return pageMetadata({
    title: `${cat.name} Calculators — Free Online Tools`,
    description: `${cat.description} Browse ${n} free ${cat.name.toLowerCase()} calculator${n === 1 ? "" : "s"} — fast, private and mobile-friendly.`,
    path: href.category(cat.id),
    ogTitle: `${cat.name} Calculators`,
  });
}

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  const cat = getCategory(category as CategoryId);
  if (!cat) notFound();
  const calcs = calcsByCategory(cat.id);
  const Icon = cat.icon;

  // Genuine cross-links: education category also points to the university GPA system.
  const uniCount = UNIVERSITIES.length;

  const crumbs = [
    { label: "Home", to: "/" },
    { label: "Categories", to: href.calculators },
    { label: cat.name },
  ];

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <JsonLd data={breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Categories", path: href.calculators },
        { name: cat.name, path: href.category(cat.id) },
      ])} />

      <Breadcrumb items={crumbs} />

      <header className="mb-8">
        <div className="flex items-center gap-3">
          <span className={`flex size-12 items-center justify-center rounded-2xl ${cat.chip}`}>
            <Icon className="size-6" aria-hidden />
          </span>
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              {cat.name} Calculators
            </h1>
            <p className="text-sm font-medium text-muted-foreground">{cat.tagline}</p>
          </div>
        </div>
        <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-muted-foreground sm:text-base">
          {cat.description}
        </p>
      </header>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
        {calcs.map((c) => (
          <CalcCard key={c.slug} slug={c.slug} />
        ))}
      </div>

      {/* Category-specific genuine extras */}
      {cat.id === "education" && (
        <section aria-labelledby="uni-extra" className="mt-10 rounded-3xl border border-emerald-500/25 bg-emerald-500/[0.06] p-5 sm:p-6">
          <h2 id="uni-extra" className="text-lg font-bold text-foreground sm:text-xl">
            Go deeper: University GPA Calculators
          </h2>
          <p className="mt-2 max-w-3xl text-[15px] leading-relaxed text-foreground/75">
            Beyond the standard scales, our university system hosts calculators tailored to
            institutions with verified grading scales — plus honest manual-scale fallbacks for
            every other university in the database ({uniCount} so far, across 8 countries).
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {["massachusetts-institute-of-technology", "riphah-international-university"].map((slug) => {
              const u = UNIVERSITIES.find((x) => x.slug === slug);
              if (!u) return null;
              const scale = u.scaleId ? getScale(u.scaleId) : undefined;
              return (
                <Link
                  key={u.slug}
                  href={`/gpa-calculator/${u.slug}`}
                  className="group flex min-w-0 items-center gap-3 rounded-2xl border border-border bg-card p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:border-emerald-500/40 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                    <GraduationCap className="size-5" aria-hidden />
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-semibold text-foreground/90 group-hover:text-emerald-600 dark:group-hover:text-emerald-400">
                      {u.shortName ?? u.name} GPA Calculator
                    </span>
                    <span className="block truncate text-xs text-muted-foreground">
                      {scale ? `Verified: ${scale.name}` : "Manual scale selection"}
                    </span>
                  </span>
                </Link>
              );
            })}
          </div>
          <Link
            href={href.gpaHub}
            className="mt-4 inline-flex min-h-11 items-center gap-1.5 rounded-xl bg-emerald-600 px-5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 dark:bg-emerald-500 dark:hover:bg-emerald-600"
          >
            Open the University GPA section
            <ChevronRight className="size-4" aria-hidden />
          </Link>
        </section>
      )}

      {cat.id === "everyday" && calcs.length > 0 && (
        <section aria-labelledby="everyday-extra" className="mt-10">
          <h2 id="everyday-extra" className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
            More everyday helpers
          </h2>
          <p className="mt-2 max-w-3xl text-[15px] leading-relaxed text-foreground/75">
            A few tools from other categories earn their place in daily life too — a{" "}
            <Link href={href.calc("percentage")} className="font-semibold text-emerald-600 hover:underline dark:text-emerald-400">percentage calculator</Link>{" "}
            for tips and mark-ups, the{" "}
            <Link href={href.calc("age")} className="font-semibold text-emerald-600 hover:underline dark:text-emerald-400">age calculator</Link>{" "}
            for birthdays and deadlines, and the{" "}
            <Link href={href.calc("date-difference")} className="font-semibold text-emerald-600 hover:underline dark:text-emerald-400">date difference calculator</Link>{" "}
            for countdowns to holidays, trips and launches.
          </p>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
            {["percentage", "age", "date-difference"].map((slug) => (
              <MiniCalcCard key={slug} slug={slug} />
            ))}
          </div>
        </section>
      )}

      <AdPlaceholder slot={`category-${cat.id}-bottom`} className="mt-10" />

      {/* Other categories */}
      <nav aria-label="Other categories" className="mt-10">
        <h2 className="text-lg font-bold text-foreground">Other categories</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {CATEGORIES.filter((c) => c.id !== cat.id).map((c) => (
            <Link
              key={c.id}
              href={href.category(c.id)}
              className="inline-flex min-h-11 items-center rounded-full border border-border bg-card px-4 text-sm font-semibold text-foreground/80 shadow-sm transition-colors hover:border-emerald-500/40 hover:text-emerald-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:hover:text-emerald-400"
            >
              {c.name}
            </Link>
          ))}
        </div>
      </nav>
    </div>
  );
}
