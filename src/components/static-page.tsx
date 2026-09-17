import * as React from "react";
import { Breadcrumb } from "@/components/calc-ui";
import { JsonLd, breadcrumbJsonLd, type Crumb } from "@/lib/seo";

/**
 * Shared shell for static pages (about, contact, legal pages):
 * breadcrumb → H1 → lead → prose sections.
 */
export function StaticPage({
  title,
  lead,
  updated,
  crumbs,
  children,
}: {
  title: string;
  lead?: string;
  /** ISO date shown as "Last updated". */
  updated?: string;
  crumbs: Crumb[];
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6 sm:py-10">
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <Breadcrumb items={crumbs.map((c) => ({ label: c.name, to: c.path }))} />
      <header className="mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">{title}</h1>
        {lead && <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground sm:text-base">{lead}</p>}
        {updated && <p className="mt-2 text-xs text-muted-foreground">Last updated: {updated}</p>}
      </header>
      <div className="space-y-8">{children}</div>
    </div>
  );
}

export function Prose({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="text-xl font-bold tracking-tight text-foreground">{title}</h2>
      <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-foreground/75">{children}</div>
    </section>
  );
}
