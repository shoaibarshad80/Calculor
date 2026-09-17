/**
 * Route table — shared by server and client components.
 * (Plain data module: no "use client" here.)
 */
export const href = {
  home: "/",
  calculators: "/calculators",
  about: "/about",
  contact: "/contact",
  privacy: "/privacy-policy",
  terms: "/terms",
  disclaimer: "/disclaimer",
  gpaHub: "/gpa-calculator",
  universities: "/gpa-calculator/universities",
  calc: (slug: string) => `/${slug}-calculator`,
  category: (id: string) => `/categories/${id}`,
  university: (slug: string) => `/gpa-calculator/${slug}`,
};
