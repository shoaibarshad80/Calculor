import type { Metadata } from "next";
import { SITE } from "@/lib/site";

/* ------------------------------------------------------------------ */
/* Per-page metadata                                                   */
/* ------------------------------------------------------------------ */

interface PageMetaInput {
  title: string;
  description: string;
  /** Absolute path, e.g. "/gpa-calculator". */
  path: string;
  ogTitle?: string;
  /** Set false for pages that should stay out of the index. */
  index?: boolean;
}

/** Build unique, SEO-complete metadata for a page. */
export function pageMetadata({
  title,
  description,
  path,
  ogTitle,
  index = true,
}: PageMetaInput): Metadata {
  const url = `${SITE.url}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: ogTitle ?? title,
      description,
      url,
      siteName: SITE.name,
      type: "website",
      images: [{ url: `/og?title=${encodeURIComponent(ogTitle ?? title)}`, width: 1200, height: 630, alt: ogTitle ?? title }],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle ?? title,
      description,
    },
    robots: index ? { index: true, follow: true } : { index: false, follow: true },
  };
}

/* ------------------------------------------------------------------ */
/* JSON-LD builders                                                    */
/* ------------------------------------------------------------------ */

export interface Crumb {
  name: string;
  path: string;
}

export function breadcrumbJsonLd(crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: `${SITE.url}${c.path}`,
    })),
  };
}

export function webAppJsonLd(name: string, description: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name,
    description,
    url: `${SITE.url}${path}`,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Any (web browser)",
    browserRequirements: "Requires JavaScript",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    publisher: { "@type": "Organization", name: SITE.name, url: SITE.url },
  };
}

export function faqJsonLd(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

/** Render one JSON-LD script tag (server components only). */
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
