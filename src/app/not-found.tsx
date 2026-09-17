import Link from "next/link";
import { Compass, SearchX } from "lucide-react";
import { MiniCalcCard } from "@/components/calc-ui";
import { href } from "@/lib/routes";

export default function NotFound() {
  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-20 text-center sm:py-28">
      <p className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
        <SearchX className="size-7" aria-hidden />
      </p>
      <p className="mt-6 text-sm font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">404</p>
      <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
        This page doesn&apos;t exist
      </h1>
      <p className="mx-auto mt-3 max-w-md text-[15px] leading-relaxed text-muted-foreground">
        The link may be old or mistyped. Try one of the popular calculators below, or head back to
        the homepage where everything is one search away.
      </p>
      <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <Link
          href={href.home}
          className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-7 text-base font-semibold text-white shadow-sm transition-colors hover:bg-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 focus-visible:ring-offset-background dark:bg-emerald-500 dark:hover:bg-emerald-600 sm:w-auto"
        >
          <Compass className="size-4.5" aria-hidden />
          Back to home
        </Link>
        <Link
          href={href.calculators}
          className="inline-flex h-12 w-full items-center justify-center rounded-xl border border-border bg-card px-7 text-base font-semibold text-foreground/85 shadow-sm transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:w-auto"
        >
          All calculators
        </Link>
      </div>
      <div className="mt-10 grid grid-cols-2 gap-3 text-left sm:grid-cols-4">
        {["gpa", "emi", "bmi", "percentage"].map((slug) => (
          <MiniCalcCard key={slug} slug={slug} />
        ))}
      </div>
    </div>
  );
}
