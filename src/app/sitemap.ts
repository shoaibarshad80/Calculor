import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
import { href } from "@/lib/routes";
import { CATEGORIES, CALCULATORS, calcPath } from "@/lib/calc-meta";
import { COUNTRIES, UNIVERSITIES, countryPath, universityPath } from "@/lib/universities";

/**
 * Sitemap policy: only pages with meaningful, unique, indexable value.
 * University pages are included ONLY when their grading scale is verified
 * from an official source — unverified pages stay out (robots noindex) so we
 * never auto-index thin pages.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticPages: MetadataRoute.Sitemap = [
    { url: `${SITE.url}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE.url}${href.calculators}`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    ...CATEGORIES.map((c) => ({
      url: `${SITE.url}${href.category(c.id)}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    // GPA hub first so it wins the dedupe below — /gpa-calculator is both the
    // hub page and the "gpa" calculator's own route.
    { url: `${SITE.url}${href.gpaHub}`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE.url}${href.universities}`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    ...CALCULATORS.map((c) => ({
      url: `${SITE.url}${calcPath(c.slug)}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    ...COUNTRIES.map((c) => ({
      url: `${SITE.url}${countryPath(c)}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...UNIVERSITIES.filter((u) => u.scaleId).map((u) => ({
      url: `${SITE.url}${universityPath(u)}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    { url: `${SITE.url}${href.about}`, lastModified: now, changeFrequency: "yearly", priority: 0.4 },
    { url: `${SITE.url}${href.contact}`, lastModified: now, changeFrequency: "yearly", priority: 0.4 },
    { url: `${SITE.url}${href.privacy}`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE.url}${href.terms}`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE.url}${href.disclaimer}`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
  ];

  // De-duplicate by URL (first occurrence wins) so Google never sees repeats.
  const seen = new Set<string>();
  return staticPages.filter((e) => (seen.has(e.url) ? false : (seen.add(e.url), true)));
}
