import type { Metadata } from "next";
import { StaticPage, Prose } from "@/components/static-page";
import { pageMetadata } from "@/lib/seo";
import { href } from "@/lib/routes";
import { SITE } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy — What We Collect (Almost Nothing)",
  description:
    "CalcHub's privacy policy in plain language: calculations run locally in your browser, we store no personal data, and advertising is clearly separated from tools.",
  path: href.privacy,
  ogTitle: "Privacy Policy",
});

export default function PrivacyPolicyPage() {
  return (
    <StaticPage
      title="Privacy Policy"
      lead="The short version: your calculations never leave your device, we don't require accounts, and we collect essentially nothing."
      updated="2026-09-14"
      crumbs={[{ name: "Home", path: "/" }, { name: "Privacy Policy", path: href.privacy }]}
    >
      <Prose title="Calculations stay on your device">
        <p>
          Every calculator on {SITE.name} runs entirely in your browser using client-side
          JavaScript. The numbers you enter — loan amounts, grades, dates, weights — are not sent
          to our servers, not saved to a database and not visible to anyone but you. When you close
          the page, the values are gone. This is a deliberate design decision: a calculator that
          respects your data is more useful than one that quietly harvests it.
        </p>
      </Prose>

      <Prose title="What we store locally in your browser">
        <p>
          We use your browser&apos;s localStorage for one thing: remembering your light/dark theme
          preference. This preference never leaves your device and can be erased at any time by
          clearing your browser storage. We do not use localStorage or cookies to track the
          calculations you perform.
        </p>
      </Prose>

      <Prose title="Accounts and personal information">
        <p>
          There are no accounts on {SITE.name}. We never ask for your name, email address, phone
          number or payment details to use a calculator. The only personal information we ever
          receive is what you voluntarily type into an email to us via the{" "}
          <a href={href.contact} className="font-semibold text-emerald-600 hover:underline dark:text-emerald-400">contact page</a> — and we use it solely to
          reply to that conversation.
        </p>
      </Prose>

      <Prose title="Server logs">
        <p>
          Like virtually every website, our hosting infrastructure may process standard technical
          request data (such as IP addresses, user agent strings and requested URLs) for security,
          abuse prevention and delivering the pages you ask for. This data is not used to build
          advertising profiles about you and is retained only for as long as operationally needed.
        </p>
      </Prose>

      <Prose title="Advertising">
        <p>
          {SITE.name} is supported by advertising, and ad slots are clearly labeled — never placed
          inside a calculator, over a button, or disguised as content. When advertising is enabled,
          third-party ad networks (such as Google AdSense) may serve ads and use cookies or similar
          technologies to measure performance and, where allowed, personalize ads based on your
          prior visits to this or other websites. You can opt out of personalized advertising in
          your Google settings at adssettings.google.com, or via your browser&apos;s privacy
          controls. Ad networks operate under their own privacy policies.
        </p>
      </Prose>

      <Prose title="Children's privacy">
        <p>
          The site is a general-audience tool and is not directed at children under 13. We do not
          knowingly collect personal information from anyone, including children — there is simply
          nothing to collect, because no accounts exist.
        </p>
      </Prose>

      <Prose title="Changes to this policy">
        <p>
          If this policy changes, the updated date at the top will change with it, and material
          changes will be described here in plain language. Questions about privacy are welcome at{" "}
          <a href={`mailto:${SITE.email}`} className="font-semibold text-emerald-600 hover:underline dark:text-emerald-400">{SITE.email}</a>.
        </p>
      </Prose>
    </StaticPage>
  );
}
