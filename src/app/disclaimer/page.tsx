import type { Metadata } from "next";
import { StaticPage, Prose } from "@/components/static-page";
import { pageMetadata } from "@/lib/seo";
import { href } from "@/lib/routes";
import { SITE } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Disclaimer — Estimates, Not Professional Advice",
  description:
    "CalcHub's disclaimer: calculator results are informational estimates. Financial, health and GPA limitations explained in plain language.",
  path: href.disclaimer,
  ogTitle: "Disclaimer",
});

export default function DisclaimerPage() {
  return (
    <StaticPage
      title="Disclaimer"
      lead="What our calculators are — and what they are not."
      updated="2026-09-14"
      crumbs={[{ name: "Home", path: "/" }, { name: "Disclaimer", path: href.disclaimer }]}
    >
      <Prose title="General information only">
        <p>
          All content and results on {SITE.name} are provided for general informational and
          educational purposes. While we verify every formula against published sources and test
          the calculators by hand, we make no representation or warranty of any kind regarding
          accuracy, completeness or suitability for your particular situation. Always confirm
          critical figures with an authoritative source before acting on them.
        </p>
      </Prose>

      <Prose title="Financial calculators (EMI, compound interest, salary, discount)">
        <p>
          Loan, savings and salary results are mathematical estimates. Your lender&apos;s actual
          terms may include fees, insurance, floating-rate resets, payment rounding and other
          factors these tools deliberately exclude. Tax and deduction figures depend entirely on
          your jurisdiction and personal situation — the salary calculator applies only the
          percentages you enter, and is not tax advice. Consult your lender or a qualified
          financial professional before making borrowing or investing decisions.
        </p>
      </Prose>

      <Prose title="Health calculators (BMI)">
        <p>
          BMI is a population-level screening measure, not a diagnosis of body fatness or health.
          It does not distinguish muscle from fat, does not describe fat distribution, and is not
          valid as an adult measure for children or pregnant people. A result outside the normal
          range is a reason to talk to a healthcare professional — not a conclusion on its own.
        </p>
      </Prose>

      <Prose title="Education calculators (GPA, CGPA, grades)">
        <p>
          GPA and grade results follow the scale you select. Where a university grading scale is
          described as &ldquo;verified&rdquo;, it was checked against the cited official source on
          the date shown — institutions can change their rules, so the registrar remains the final
          authority. Percentage conversions (such as CGPA × 9.5) are widely used approximations,
          not official figures, unless your institution says otherwise.
        </p>
      </Prose>

      <Prose title="University grading scales">
        <p>
          Our university pages distinguish clearly between scales verified from official sources
          and those that are not. Where no verified scale exists, we say so and offer manual scale
          selection rather than inventing data. These pages are independent tools and are not
          affiliated with, endorsed by, or officially connected to any university.
        </p>
      </Prose>

      <Prose title="Limitation of liability">
        <p>
          To the fullest extent permitted by law, {SITE.name} and its maintainers are not liable
          for any loss or damage arising from the use of, or reliance on, the site or its results.
          If you believe a calculation is wrong, please tell us via the{" "}
          <a href={href.contact} className="font-semibold text-emerald-600 hover:underline dark:text-emerald-400">contact page</a> — corrections make the
          tool better for everyone.
        </p>
      </Prose>
    </StaticPage>
  );
}
