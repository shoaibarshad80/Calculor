import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Breadcrumb } from "@/components/calc-ui";
import { UniversitySearch } from "@/components/university-search";
import { AdPlaceholder } from "@/components/ad-placeholder";
import { JsonLd, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { href } from "@/lib/routes";
import { COUNTRIES, UNIVERSITIES } from "@/lib/universities";

export const metadata: Metadata = pageMetadata({
  title: "University GPA Calculators — Browse by University & Country",
  description:
    "Browse our university GPA calculator directory: verified grading scales, country guides and honest manual-scale fallbacks for universities worldwide.",
  path: href.universities,
  ogTitle: "University GPA Calculators Directory",
});

export default function UniversitiesPage() {
  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
      <JsonLd data={breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Education", path: href.category("education") },
        { name: "GPA Calculator", path: href.gpaHub },
        { name: "Universities", path: href.universities },
      ])} />

      <Breadcrumb items={[
        { label: "Home", to: "/" },
        { label: "Education", to: href.category("education") },
        { label: "GPA Calculator", to: href.gpaHub },
        { label: "Universities" },
      ]} />

      <header className="mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
          University GPA Calculators
        </h1>
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-muted-foreground sm:text-base">
          Find your university&apos;s GPA calculator below. Where a grading scale has been verified
          from an official source, the calculator is tailored to it; where one has not, we say so
          honestly and let you select a scale manually — we never invent grading systems.
        </p>
        <p className="mt-3 text-sm text-muted-foreground">
          {UNIVERSITIES.length} universities across {COUNTRIES.length} countries · added carefully, not in bulk.
        </p>
      </header>

      <UniversitySearch variant="directory" id="directory-uni-search" />

      <AdPlaceholder slot="universities-bottom" className="mt-10" />

      <div className="mt-8">
        <Link
          href={href.gpaHub}
          className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-border bg-card px-5 text-sm font-semibold text-foreground/85 shadow-sm transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
        >
          <ArrowLeft className="size-4" aria-hidden />
          Back to the GPA Calculator
        </Link>
      </div>
    </div>
  );
}
