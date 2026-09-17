"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import {
  Calculator,
  Building2,
  ChevronDown,
  ChevronRight,
  GraduationCap,
  Home,
  Info,
  LayoutGrid,
  Mail,
  Menu,
  Moon,
  Search,
  SearchX,
  Sun,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { CATEGORIES, CALCULATORS, searchSite, type SearchHit } from "@/lib/calc-meta";
import { href } from "@/lib/routes";
import { SITE } from "@/lib/site";

/* ------------------------------------------------------------------ */
/* Logo                                                                */
/* ------------------------------------------------------------------ */

export function Logo() {
  return (
    <Link
      href={href.home}
      className="group flex shrink-0 items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
      aria-label={`${SITE.name} — home`}
    >
      <span className="flex size-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-700 text-white shadow-sm transition-transform duration-300 motion-safe:group-hover:rotate-6 motion-safe:group-hover:scale-105">
        <Calculator className="size-5" aria-hidden />
      </span>
      <span className="text-lg font-extrabold tracking-tight text-foreground">
        Calc<span className="text-emerald-600 dark:text-emerald-400">Hub</span>
      </span>
    </Link>
  );
}

/* ------------------------------------------------------------------ */
/* Smart search (calculators + universities + pages)                   */
/* ------------------------------------------------------------------ */

function KindIcon({ kind }: { kind: SearchHit["kind"] }) {
  if (kind === "university") return <GraduationCap className="size-4" aria-hidden />;
  if (kind === "page") return <LayoutGrid className="size-4" aria-hidden />;
  return <Calculator className="size-4" aria-hidden />;
}

export function CalculatorSearch({
  size = "sm",
  placeholder = "Search calculators…",
  autoFocus = false,
  id = "calc-search",
  onNavigate,
}: {
  size?: "sm" | "lg";
  placeholder?: string;
  autoFocus?: boolean;
  id?: string;
  onNavigate?: () => void;
}) {
  const [query, setQuery] = React.useState("");
  const [open, setOpen] = React.useState(false);
  const [active, setActive] = React.useState(-1);
  const boxRef = React.useRef<HTMLDivElement>(null);
  const router = useRouter();
  const results = React.useMemo(() => searchSite(query, 8), [query]);

  React.useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (boxRef.current && !boxRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  const go = (path: string) => {
    router.push(path);
    setQuery("");
    setActive(-1);
    setOpen(false);
    onNavigate?.();
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setOpen(true);
      setActive((a) => (results.length === 0 ? -1 : (a + 1) % results.length));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => (results.length === 0 ? -1 : (a - 1 + results.length) % results.length));
    } else if (e.key === "Enter") {
      e.preventDefault();
      const pick = results[active] ?? results[0];
      if (pick) go(pick.path);
    } else if (e.key === "Escape") {
      setOpen(false);
      setActive(-1);
    }
  };

  return (
    <div ref={boxRef} className="relative w-full">
      <div className="relative">
        <Search
          className={`pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground ${size === "lg" ? "size-5 icon-pulse-soft" : "size-4"}`}
          aria-hidden
        />
        <input
          id={id}
          type="search"
          role="combobox"
          aria-expanded={open && results.length > 0}
          aria-label="Search calculators and universities"
          aria-controls={`${id}-results`}
          aria-activedescendant={active >= 0 ? `${id}-opt-${active}` : undefined}
          autoComplete="off"
          autoFocus={autoFocus}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
            setActive(-1);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={onKeyDown}
          placeholder={placeholder}
          className={`w-full rounded-xl border border-border bg-card pl-10 pr-4 text-foreground shadow-sm transition-all placeholder:text-muted-foreground/70 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 ${
            size === "lg" ? "h-14 pl-12 text-base sm:text-lg" : "h-11 text-sm"
          }`}
        />
      </div>

      {open && query.trim() !== "" && (
        <div
          id={`${id}-results`}
          role="listbox"
          aria-label="Search results"
          className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-2xl border border-border bg-popover shadow-xl"
        >
          {results.length === 0 ? (
            <div className="flex items-center gap-2.5 px-4 py-5 text-sm text-muted-foreground">
              <SearchX className="size-4 text-muted-foreground/70" aria-hidden />
              No matches for “{query.trim()}”. Try “GPA”, “loan”, “BMI” or a university name.
            </div>
          ) : (
            <ul className="max-h-80 overflow-y-auto py-1.5">
              {results.map((r, i) => (
                <li
                  key={`${r.path}-${i}`}
                  id={`${id}-opt-${i}`}
                  role="option"
                  aria-selected={i === active}
                >
                  <button
                    type="button"
                    onClick={() => go(r.path)}
                    onMouseEnter={() => setActive(i)}
                    className={`flex w-full items-center gap-3 px-4 py-2.5 text-left transition-colors focus-visible:outline-none ${
                      i === active ? "bg-emerald-500/10" : "hover:bg-muted/70"
                    }`}
                  >
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted text-emerald-600 dark:text-emerald-400">
                      <KindIcon kind={r.kind} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold text-foreground/90">{r.title}</span>
                      <span className="block truncate text-xs text-muted-foreground">
                        {r.context} · {r.description}
                      </span>
                    </span>
                    <ChevronRight className="size-4 shrink-0 text-muted-foreground/50" aria-hidden />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Theme toggle                                                        */
/* ------------------------------------------------------------------ */

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => setMounted(true), []);

  return (
    <button
      type="button"
      aria-label={mounted && resolvedTheme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className="inline-flex size-11 items-center justify-center rounded-xl text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
    >
      {mounted && resolvedTheme === "dark" ? (
        <Sun className="size-5" aria-hidden />
      ) : (
        <Moon className="size-5" aria-hidden />
      )}
    </button>
  );
}

/* ------------------------------------------------------------------ */
/* Header                                                              */
/* ------------------------------------------------------------------ */

const NAV_LINKS = [
  { label: "Home", to: href.home, icon: Home },
  { label: "Calculators", to: href.calculators, icon: Calculator },
  { label: "University GPA", to: href.gpaHub, icon: GraduationCap },
  { label: "About", to: href.about, icon: Info },
  { label: "Contact", to: href.contact, icon: Mail },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const pathname = usePathname();

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (to: string) => pathname === to || (to !== "/" && pathname.startsWith(to + "/"));

  const linkCls = (to: string) =>
    `relative rounded-lg px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
      isActive(to)
        ? "bg-emerald-500/10 font-semibold text-emerald-600 dark:text-emerald-400"
        : "text-foreground/75 hover:bg-muted hover:text-foreground"
    }`;

  return (
    <header
      className={`sticky top-0 z-40 border-b border-border/80 bg-background/90 backdrop-blur-md transition-shadow duration-300 ${
        scrolled ? "shadow-lg shadow-slate-900/[0.06] dark:shadow-black/30" : ""
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-2 px-4 sm:gap-4 sm:px-6">
        <Logo />

        {/* Desktop nav */}
        <nav aria-label="Main navigation" className="ml-2 hidden items-center gap-0.5 lg:ml-3 lg:flex">
          {NAV_LINKS.slice(0, 2).map((l) => (
            <Link key={l.to} href={l.to} aria-current={isActive(l.to) ? "page" : undefined} className={linkCls(l.to)}>
              {l.label}
            </Link>
          ))}
          <DropdownMenu>
            <DropdownMenuTrigger className="rounded-lg px-3 py-2 text-sm font-medium text-foreground/75 transition-colors outline-none hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-emerald-500 data-[state=open]:bg-muted data-[state=open]:text-foreground">
              <span className="inline-flex items-center gap-1">
                Categories
                <ChevronDown className="size-3.5" aria-hidden />
              </span>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-64">
              {CATEGORIES.map((c) => {
                const Icon = c.icon;
                return (
                  <DropdownMenuItem key={c.id} asChild>
                    <Link href={href.category(c.id)} className="flex cursor-pointer items-center gap-3">
                      <span className={`flex size-8 items-center justify-center rounded-lg ${c.chip}`}>
                        <Icon className="size-4" aria-hidden />
                      </span>
                      <span>
                        <span className="block text-sm font-semibold">{c.name}</span>
                        <span className="block text-xs text-muted-foreground">{c.tagline}</span>
                      </span>
                    </Link>
                  </DropdownMenuItem>
                );
              })}
            </DropdownMenuContent>
          </DropdownMenu>
          {NAV_LINKS.slice(2).map((l) => (
            <Link key={l.to} href={l.to} aria-current={isActive(l.to) ? "page" : undefined} className={linkCls(l.to)}>
              {l.label}
            </Link>
          ))}
        </nav>

        {/* Desktop search */}
        <div className="ml-auto hidden w-56 md:block lg:w-64">
          <CalculatorSearch id="header-search" />
        </div>

        <div className="ml-auto flex items-center gap-0.5 md:ml-2">
          <ThemeToggle />

          {/* Mobile search trigger */}
          <button
            type="button"
            aria-label="Open search"
            aria-expanded={mobileSearchOpen}
            onClick={() => setMobileSearchOpen((v) => !v)}
            className="inline-flex size-11 items-center justify-center rounded-xl text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 md:hidden"
          >
            <Search className="size-5" aria-hidden />
          </button>

          {/* Mobile hamburger */}
          <div className="md:hidden">
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger
                aria-label="Open menu"
                className="inline-flex size-11 items-center justify-center rounded-xl text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
              >
                <Menu className="size-6" aria-hidden />
              </SheetTrigger>
              <SheetContent side="right" aria-describedby={undefined} className="w-80 max-w-[85vw] overflow-y-auto p-5">
                <SheetTitle className="sr-only">Menu</SheetTitle>
                <div className="mb-5">
                  <Logo />
                </div>
                <nav aria-label="Mobile navigation" className="space-y-1">
                  {NAV_LINKS.map((l) => {
                    const Icon = l.icon;
                    const active = isActive(l.to);
                    return (
                      <Link
                        key={l.to}
                        href={l.to}
                        onClick={() => setMobileOpen(false)}
                        aria-current={active ? "page" : undefined}
                        className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-[15px] font-medium transition-colors ${
                          active
                            ? "bg-emerald-500/10 font-semibold text-emerald-600 dark:text-emerald-400"
                            : "text-foreground/85 hover:bg-emerald-500/10 hover:text-emerald-600 dark:hover:text-emerald-400"
                        }`}
                      >
                        <span
                          className={`flex size-8 items-center justify-center rounded-lg ${
                            active ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400" : "bg-muted text-muted-foreground"
                          }`}
                        >
                          <Icon className="size-4" aria-hidden />
                        </span>
                        {l.label}
                      </Link>
                    );
                  })}
                </nav>
                <p className="mb-2 mt-6 px-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Categories
                </p>
                <nav aria-label="Categories" className="space-y-1">
                  {CATEGORIES.map((c) => {
                    const Icon = c.icon;
                    return (
                      <Link
                        key={c.id}
                        href={href.category(c.id)}
                        onClick={() => setMobileOpen(false)}
                        className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-[15px] font-medium text-foreground/85 transition-colors hover:bg-emerald-500/10 hover:text-emerald-600 dark:hover:text-emerald-400"
                      >
                        <span className={`flex size-8 items-center justify-center rounded-lg ${c.chip}`}>
                          <Icon className="size-4" aria-hidden />
                        </span>
                        {c.name}
                      </Link>
                    );
                  })}
                </nav>
                <p className="mb-2 mt-6 px-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Popular calculators
                </p>
                <nav aria-label="Popular calculators" className="space-y-1 pb-4">
                  {CALCULATORS.filter((c) => c.popular).map((c) => (
                    <Link
                      key={c.slug}
                      href={href.calc(c.slug)}
                      onClick={() => setMobileOpen(false)}
                      className="block rounded-xl px-3 py-2.5 text-[15px] font-medium text-foreground/85 transition-colors hover:bg-emerald-500/10 hover:text-emerald-600 dark:hover:text-emerald-400"
                    >
                      {c.name}
                    </Link>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>

      {/* Mobile search bar (collapsible) */}
      {mobileSearchOpen && (
        <div className="border-t border-border/70 px-4 py-3 md:hidden">
          <CalculatorSearch id="mobile-inline-search" autoFocus placeholder="Search calculators or universities…" onNavigate={() => setMobileSearchOpen(false)} />
        </div>
      )}
    </header>
  );
}

/* ------------------------------------------------------------------ */
/* Footer                                                              */
/* ------------------------------------------------------------------ */

const FOOTER_CALCS = ["gpa", "cgpa", "emi", "bmi", "percentage", "compound-interest"];

/** Compact pill link used in the mobile footer. */
function FooterPill({ to, children, accent = false }: { to: string; children: React.ReactNode; accent?: boolean }) {
  return (
    <Link
      href={to}
      className={`inline-flex min-h-9 items-center rounded-full border px-3.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
        accent
          ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-400 hover:bg-emerald-500/25"
          : "border-slate-700 bg-slate-800/60 text-slate-300 hover:border-emerald-500/50 hover:text-emerald-400"
      }`}
    >
      {children}
    </Link>
  );
}

export function Footer() {
  const year = 2026; // static year keeps SSR/client output identical
  return (
    <footer className="mt-auto bg-slate-900 text-slate-300 dark:bg-slate-950 dark:text-slate-300">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* ------------------------------------ Mobile: compact pill footer */}
        <div className="py-6 lg:hidden">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="flex size-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-700 text-white">
                <Calculator className="size-5" aria-hidden />
              </span>
              <span className="text-lg font-extrabold tracking-tight text-white">
                Calc<span className="text-emerald-400">Hub</span>
              </span>
            </div>
            <a
              href={`mailto:${SITE.email}`}
              aria-label={`Email ${SITE.name}`}
              className="inline-flex size-10 items-center justify-center rounded-xl border border-slate-700 text-slate-300 transition-colors hover:border-emerald-500/50 hover:text-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
            >
              <Mail className="size-4.5" aria-hidden />
            </a>
          </div>

          <p className="mt-3 text-[13px] leading-relaxed text-slate-400">
            Free, fast and private online calculators — every calculation runs in your browser.
          </p>

          <nav aria-label="Footer — popular calculators" className="mt-4 flex flex-wrap gap-2">
            {FOOTER_CALCS.map((slug) => {
              const c = CALCULATORS.find((x) => x.slug === slug);
              if (!c) return null;
              return (
                <FooterPill key={slug} to={href.calc(slug)}>
                  {c.name.replace(" Calculator", "")}
                </FooterPill>
              );
            })}
            <FooterPill to={href.calculators} accent>
              All calculators →
            </FooterPill>
          </nav>

          <nav aria-label="Footer — explore" className="mt-2 flex flex-wrap gap-2">
            <FooterPill to={href.gpaHub}>University GPA</FooterPill>
            <FooterPill to={href.about}>About</FooterPill>
            <FooterPill to={href.contact}>Contact</FooterPill>
            <FooterPill to={href.privacy}>Privacy</FooterPill>
            <FooterPill to={href.terms}>Terms</FooterPill>
            <FooterPill to={href.disclaimer}>Disclaimer</FooterPill>
          </nav>

          <div className="mt-5 border-t border-slate-800 pt-4 text-center text-[11px] leading-relaxed text-slate-500">
            <p>© {year} {SITE.name}. All rights reserved.</p>
            <p className="mt-1">Results are informational and not a substitute for professional advice.</p>
          </div>
        </div>

        {/* ---------------------------------------- Desktop: 4-column footer */}
        <div className="hidden py-12 lg:block">
          <div className="grid grid-cols-4 gap-x-8 gap-y-10">
            <div>
              <div className="flex items-center gap-2.5">
                <span className="flex size-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-700 text-white">
                  <Calculator className="size-5" aria-hidden />
                </span>
                <span className="text-lg font-extrabold tracking-tight text-white">
                  Calc<span className="text-emerald-400">Hub</span>
                </span>
              </div>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
                Free, fast and easy online calculators for finance, education, health and everyday
                life. Every calculation runs privately in your browser.
              </p>
              <p className="mt-4 text-sm text-slate-400">
                Contact:{" "}
                <a href={`mailto:${SITE.email}`} className="rounded text-slate-300 underline-offset-2 transition-colors hover:text-emerald-400 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500">
                  {SITE.email}
                </a>
              </p>
            </div>

            <nav aria-label="Footer — calculators">
              <h3 className="flex items-center gap-1.5 text-sm font-semibold uppercase tracking-wider text-white">
                <Calculator className="size-3.5 text-emerald-400" aria-hidden />
                Calculators
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {FOOTER_CALCS.map((slug) => {
                  const c = CALCULATORS.find((x) => x.slug === slug);
                  if (!c) return null;
                  return (
                    <li key={slug}>
                      <Link href={href.calc(slug)} className="rounded text-slate-400 transition-colors hover:text-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500">
                        {c.name}
                      </Link>
                    </li>
                  );
                })}
                <li>
                  <Link href={href.calculators} className="rounded font-medium text-slate-300 transition-colors hover:text-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500">
                    All calculators →
                  </Link>
                </li>
              </ul>
            </nav>

            <nav aria-label="Footer — categories">
              <h3 className="flex items-center gap-1.5 text-sm font-semibold uppercase tracking-wider text-white">
                <LayoutGrid className="size-3.5 text-emerald-400" aria-hidden />
                Categories
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {CATEGORIES.map((c) => (
                  <li key={c.id}>
                    <Link href={href.category(c.id)} className="rounded text-slate-400 transition-colors hover:text-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500">
                      {c.name}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href={href.gpaHub} className="rounded text-slate-400 transition-colors hover:text-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500">
                    University GPA
                  </Link>
                </li>
              </ul>
            </nav>

            <nav aria-label="Footer — company">
              <h3 className="flex items-center gap-1.5 text-sm font-semibold uppercase tracking-wider text-white">
                <Building2 className="size-3.5 text-emerald-400" aria-hidden />
                Company
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li><Link href={href.about} className="rounded text-slate-400 transition-colors hover:text-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500">About</Link></li>
                <li><Link href={href.contact} className="rounded text-slate-400 transition-colors hover:text-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500">Contact</Link></li>
                <li><Link href={href.privacy} className="rounded text-slate-400 transition-colors hover:text-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500">Privacy Policy</Link></li>
                <li><Link href={href.terms} className="rounded text-slate-400 transition-colors hover:text-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500">Terms</Link></li>
                <li><Link href={href.disclaimer} className="rounded text-slate-400 transition-colors hover:text-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500">Disclaimer</Link></li>
              </ul>
            </nav>
          </div>

          <div className="mt-12 flex items-center justify-between border-t border-slate-800 pt-5 text-xs text-slate-500">
            <p>© {year} {SITE.name}. All rights reserved.</p>
            <p>Results are for informational purposes and should not replace professional advice.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
