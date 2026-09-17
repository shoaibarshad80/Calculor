import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "@/components/theme-provider";
import { Footer, Header } from "@/components/site-chrome";
import { JsonLd } from "@/lib/seo";
import { SITE } from "@/lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — Free Online Calculators for Finance, Math, Health & Education`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  keywords: [
    "online calculator",
    "free calculator",
    "percentage calculator",
    "age calculator",
    "EMI calculator",
    "loan calculator",
    "BMI calculator",
    "GPA calculator",
    "CGPA calculator",
    "compound interest calculator",
    "discount calculator",
    "salary calculator",
    "date difference calculator",
    "university GPA calculator",
  ],
  authors: [{ name: SITE.name }],
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title: `${SITE.name} — ${SITE.tagline}`,
    description: SITE.description,
    type: "website",
    siteName: SITE.name,
    images: [{ url: `/og?title=${encodeURIComponent(SITE.name + " — " + SITE.tagline)}`, width: 1200, height: 630, alt: `${SITE.name} — ${SITE.tagline}` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} — ${SITE.tagline}`,
    description: SITE.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE.name,
  url: SITE.url,
  description: "Free online calculators for finance, math, education, health, and date & time.",
  publisher: {
    "@type": "Organization",
    name: SITE.name,
    url: SITE.url,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} flex min-h-screen flex-col antialiased bg-background text-foreground`}
      >
        <ThemeProvider>
          <JsonLd data={websiteJsonLd} />
          <Header />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
