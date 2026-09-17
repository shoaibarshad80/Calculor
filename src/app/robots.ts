import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // The OG image renderer is a utility endpoint, not a page.
        disallow: ["/og"],
      },
    ],
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}
