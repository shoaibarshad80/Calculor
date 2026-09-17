import type { Metadata } from "next";
import { Breadcrumb, CalcCard, CategoryCard } from "@/components/calc-ui";
import { AdPlaceholder } from "@/components/ad-placeholder";
import { JsonLd, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { href } from "@/lib/routes";
import { CALCULATORS, CATEGORIES, calcsByCategory } from "@/lib/calc-meta";

export const metadata: Metadata = pageMetadata({
  title: "All Calculators — Every Tool on One Page",
  description:
    "Browse every free calculator on CalcHub: percentage, age, EMI, BMI, GPA, CGPA, grade, compound interest, discount, salary and date difference — with university GPA calculators too.",
  path: href.calculators,
  ogTitle: "All Calculators",
});

export default function AllCalculatorsPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <JsonLd data={breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Calculators", path: href.calculators },
      ])} />

      <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "Calculators" }]} />

      <header className="mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
          All Calculators
        </h1>
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-muted-foreground sm:text-base">
          Every calculator on {`CalcHub`}, grouped by category. Looking for your university&apos;s
          grading system instead? The{" "}
          <a href={href.gpaHub} className="font-semibold text-emerald-600 hover:underline dark:text-emerald-400">
            University GPA section
          </a>{" "}
          has its own directory.
        </p>
      </header>

      {/* By category */}
      <div className="space-y-10">
        {CATEGORIES.map((cat) => {
          const calcs = calcsByCategory(cat.id);
          if (calcs.length === 0) return null;
          const Icon = cat.icon;
          return (
            <section key={cat.id} aria-labelledby={`cat-${cat.id}`} className="scroll-mt-24">
              <div className="flex items-center justify-between gap-3">
                <h2 id={`cat-${cat.id}`} className="flex items-center gap-2.5 text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                  <span className={`flex size-9 items-center justify-center rounded-xl ${cat.chip}`}>
                    <Icon className="size-4.5" aria-hidden />
                  </span>
                  {cat.name}
                </h2>
                <a
                  href={href.category(cat.id)}
                  className="hidden shrink-0 text-sm font-semibold text-emerald-600 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 sm:inline dark:text-emerald-400"
                >
                  View category →
                </a>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
                {calcs.map((c) => (
                  <CalcCard key={c.slug} slug={c.slug} />
                ))}
              </div>
            </section>
          );
        })}
      </div>

      <AdPlaceholder slot="calculators-bottom" className="mt-10" />

      <div className="mt-10">
        <h2 className="text-lg font-bold text-foreground">Browse by category</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {CATEGORIES.map((cat) => (
            <CategoryCard key={cat.id} id={cat.id} count={calcsByCategory(cat.id).length} />
          ))}
        </div>
      </div>
    </div>
  );
}
