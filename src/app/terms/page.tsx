import type { Metadata } from "next";
import { StaticPage, Prose } from "@/components/static-page";
import { pageMetadata } from "@/lib/seo";
import { href } from "@/lib/routes";
import { SITE } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Terms of Use — Using CalcHub Calculators",
  description:
    "The terms that govern your use of CalcHub: free access, no warranty, calculators are informational tools, and fair-use rules for the site's content.",
  path: href.terms,
  ogTitle: "Terms of Use",
});

export default function TermsPage() {
  return (
    <StaticPage
      title="Terms of Use"
      lead="Plain-language terms for using CalcHub. By using the site, you agree to them."
      updated="2026-09-14"
      crumbs={[{ name: "Home", path: "/" }, { name: "Terms", path: href.terms }]}
    >
      <Prose title="Using the site">
        <p>
          {SITE.name} is free to use — no registration, no fees, no usage quotas on the
          calculators. You may use the results for personal study, budgeting, coursework,
          professional estimates and anything else lawful. You may not attempt to break the site,
          scrape it in ways that degrade it for others, or misrepresent the calculators as your own
          product.
        </p>
      </Prose>

      <Prose title="The calculators are informational tools">
        <p>
          Results are estimates computed from the formulas documented on each page. They are
          provided <strong className="font-semibold text-foreground">as is</strong>, without warranty of any kind — express or implied —
          including fitness for a particular purpose. A loan estimate is not a loan offer, a BMI
          value is not a medical assessment, and a GPA figure is not an official transcript. Verify
          anything important with the relevant professional: your lender, doctor, accountant,
          teacher or registrar.
        </p>
      </Prose>

      <Prose title="No professional advice">
        <p>
          Nothing on this site constitutes financial, medical, legal or academic advice. Content is
          general information that may not fit your specific circumstances or jurisdiction. We do
          not accept liability for decisions made based on calculator output or article content.
        </p>
      </Prose>

      <Prose title="Intellectual property">
        <p>
          The site&apos;s name, design, written explanations and code are the property of{" "}
          {SITE.name}. The underlying mathematical formulas are public knowledge and free for
          anyone to use. You may quote short excerpts of our explanations with a link back to the
          source page; wholesale copying of content or republishing of the site is not permitted.
        </p>
      </Prose>

      <Prose title="Availability and changes">
        <p>
          We aim for constant availability, but we can&apos;t guarantee the site will always be up,
          bug-free, or unchanged. Features, calculators and pages may be added, corrected or
          retired over time. Terms may be updated occasionally; the date at the top reflects the
          current version, and continued use after an update means you accept it.
        </p>
      </Prose>

      <Prose title="Contact">
        <p>
          Questions about these terms? Reach us via the{" "}
          <a href={href.contact} className="font-semibold text-emerald-600 hover:underline dark:text-emerald-400">contact page</a>.
        </p>
      </Prose>
    </StaticPage>
  );
}
