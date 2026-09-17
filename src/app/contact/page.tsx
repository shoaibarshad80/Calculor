import type { Metadata } from "next";
import { Mail } from "lucide-react";
import { StaticPage, Prose } from "@/components/static-page";
import { ContactForm } from "@/components/contact-form";
import { pageMetadata } from "@/lib/seo";
import { href } from "@/lib/routes";
import { SITE } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Contact Us — Feedback, Bugs & Calculator Requests",
  description:
    "Get in touch with the CalcHub team: report a calculation bug, request a new calculator, or send a verified grading scale for your university.",
  path: href.contact,
  ogTitle: `Contact ${SITE.name}`,
});

export default function ContactPage() {
  return (
    <StaticPage
      title="Contact Us"
      lead="Questions, bug reports, calculator requests and grading-scale corrections are all welcome."
      crumbs={[{ name: "Home", path: "/" }, { name: "Contact", path: href.contact }]}
    >
      <Prose title="The fastest way: email">
        <p className="flex items-start gap-3 rounded-2xl border border-emerald-500/25 bg-emerald-500/[0.07] p-4 sm:p-5">
          <Mail className="mt-0.5 size-5 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden />
          <span>
            Write to{" "}
            <a href={`mailto:${SITE.email}`} className="font-semibold text-emerald-700 underline underline-offset-2 dark:text-emerald-400">
              {SITE.email}
            </a>{" "}
            — we read every message and aim to reply to actionable mail within a few business days.
          </span>
        </p>
      </Prose>

      <Prose title="What helps us fix things faster">
        <ul className="list-disc space-y-2 pl-5">
          <li><strong className="font-semibold text-foreground">A calculation you think is wrong:</strong> tell us the calculator, the exact values you entered, the result you saw, and what you expected.</li>
          <li><strong className="font-semibold text-foreground">A new calculator request:</strong> describe the problem you are trying to solve and the inputs you have — the more concrete, the better.</li>
          <li><strong className="font-semibold text-foreground">A grading-scale correction:</strong> include a link to the official source (registrar page, handbook PDF, official policy) so we can verify and cite it.</li>
          <li><strong className="font-semibold text-foreground">A bug in the interface:</strong> your browser, device and a short description of what you clicked.</li>
        </ul>
      </Prose>

      <Prose title="Compose your message">
        <p>
          The form below does not send data to any server — it validates your input and opens your
          own email app with everything prefilled. Nothing is stored on our side, which keeps the
          contact process as private as the calculators themselves.
        </p>
      </Prose>

      <ContactForm email={SITE.email} />

      <Prose title="What we can't help with">
        <p>
          We can&apos;t give personal financial, medical or academic advice, predict your exact
          institution&apos;s grading table without a source, or guarantee placement in search
          results — no one honestly can. What we can do is keep the calculators accurate, the
          explanations readable and the site fast, and we take that seriously.
        </p>
      </Prose>
    </StaticPage>
  );
}
