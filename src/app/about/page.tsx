import type { Metadata } from "next";
import Link from "next/link";
import { StaticPage, Prose } from "@/components/static-page";
import { pageMetadata } from "@/lib/seo";
import { href } from "@/lib/routes";
import { SITE } from "@/lib/site";
import { CALCULATORS } from "@/lib/calc-meta";
import { UNIVERSITIES } from "@/lib/universities";

export const metadata: Metadata = pageMetadata({
  title: "About Us — The Team Behind the Calculators",
  description:
    "Who we are: CalcHub builds fast, private, accurate online calculators with published formulas and honestly verified university grading scales.",
  path: href.about,
  ogTitle: `About ${SITE.name}`,
});

export default function AboutPage() {
  return (
    <StaticPage
      title="About Us"
      lead={`${SITE.name} is a free platform of online calculators for everyday life — finance, education, health, dates and more.`}
      crumbs={[{ name: "Home", path: "/" }, { name: "About", path: href.about }]}
    >
      <Prose title="Why we built this">
        <p>
          Most calculator websites fall into two traps: they bury the tool under walls of text, or
          they show a result without ever explaining where it came from. We built {SITE.name} to be
          the opposite. Every calculator page puts the tool at the top, gets you an answer in
          seconds, and then — only if you want it — explains the exact formula, a worked example
          and the questions people actually ask about that calculation.
        </p>
        <p>
          Today the platform covers {CALCULATORS.length} core calculators across six categories —
          math, finance, education, health, date &amp; time and everyday tools — plus a dedicated{" "}
          <Link href={href.gpaHub} className="font-semibold text-emerald-600 hover:underline dark:text-emerald-400">University GPA section</Link>{" "}
          with {UNIVERSITIES.length} university and 8 country guides. The architecture is built to
          keep growing: adding calculator number {CALCULATORS.length + 1} is a deliberate, careful
          process, not a rush to inflate a sitemap.
        </p>
      </Prose>

      <Prose title="How the calculators work">
        <p>
          Every calculation runs locally in your browser. There is no backend doing the math, no
          database recording your inputs, and no account to create. You type numbers, JavaScript
          applies a published formula, and the result appears instantly — even on a slow
          connection, because pages are static and scripts are small.
        </p>
        <p>
          We use standard, verifiable formulas: the reducing-balance EMI equation used by banks,
          the WHO adult BMI categories, credit-weighted GPA arithmetic, and the standard
          calendar-borrowing method for ages and date differences. Each page documents the exact
          equation it uses, so you never have to take our word for anything.
        </p>
      </Prose>

      <Prose title="Our policy on university grading scales">
        <p>
          Grading systems differ between universities, and guessing one would produce confidently
          wrong GPAs. So our rule is simple: a university-specific scale appears only when it has
          been verified from an official source — a registrar page, an official handbook, or the
          national framework the university is required to follow — and every verified scale shows
          its source and check date. When we don&apos;t have a verified scale, the university page
          says so plainly and lets you select a scale manually. We would rather be honest than
          impressive.
        </p>
      </Prose>

      <Prose title="What we value">
        <ul className="list-disc space-y-2 pl-5">
          <li><strong className="font-semibold text-foreground">Accuracy first.</strong> Formulas are checked by hand against published sources, and example results are verified before they ship.</li>
          <li><strong className="font-semibold text-foreground">Privacy by default.</strong> No accounts, no tracking of what you calculate, no data leaving your device.</li>
          <li><strong className="font-semibold text-foreground">Speed as a feature.</strong> Static pages, minimal JavaScript, and no layout jumping — a calculator should be faster than opening a spreadsheet.</li>
          <li><strong className="font-semibold text-foreground">Honesty in content.</strong> Estimates are labeled as estimates, limitations are stated (BMI is a screening tool, not a diagnosis), and we never promise rankings or certainty we can&apos;t deliver.</li>
        </ul>
      </Prose>

      <Prose title="Get in touch">
        <p>
          Found a bug, spotted a result that looks wrong, or need a calculator we don&apos;t have
          yet? The <Link href={href.contact} className="font-semibold text-emerald-600 hover:underline dark:text-emerald-400">contact page</Link>{" "}
          explains exactly what to send so issues get fixed fast. For grading-scale corrections,
          please include the official source — those links help everyone.
        </p>
      </Prose>
    </StaticPage>
  );
}
