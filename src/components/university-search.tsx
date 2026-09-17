"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Building2, Globe2, GraduationCap, MapPin, Search, SearchX } from "lucide-react";
import { COUNTRIES, UNIVERSITIES, countryPath, getCountry, universitiesByCountry, universityPath } from "@/lib/universities";
import { getScale } from "@/lib/grade-scales";

/**
 * University search — instant client-side filtering across the university
 * database (name, short name, aliases) plus country matches.
 * variant="panel": compact panel for the homepage / GPA hub.
 * variant="directory": full directory with grouped results.
 */
export function UniversitySearch({ variant = "panel", id = "uni-search" }: { variant?: "panel" | "directory"; id?: string }) {
  const [query, setQuery] = React.useState("");
  const q = query.trim().toLowerCase();

  const uniMatches = React.useMemo(() => {
    if (!q) return [];
    return UNIVERSITIES.filter((u) => {
      const hay = [u.name, u.shortName ?? "", ...u.aliases, getCountry(u.country)?.name ?? ""]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
  }, [q]);

  const countryMatches = React.useMemo(() => {
    if (!q) return [];
    return COUNTRIES.filter(
      (c) => c.name.toLowerCase().includes(q) || c.slug.includes(q)
    );
  }, [q]);

  if (variant === "directory") {
    const groups = q
      ? [{ country: null, unis: uniMatches }]
      : COUNTRIES.map((c) => ({ country: c, unis: universitiesByCountry(c.slug) })).filter((g) => g.unis.length > 0);
    const nothingFound = q && uniMatches.length === 0 && countryMatches.length === 0;

    return (
      <div className="space-y-6">
        <div className="relative">
          <Search className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" aria-hidden />
          <input
            id={id}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search universities or countries…"
            aria-label="Search universities"
            className="h-13 w-full rounded-2xl border border-border bg-card py-3.5 pl-12 pr-4 text-base text-foreground shadow-sm transition-all placeholder:text-muted-foreground/70 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
          />
        </div>

        {q && countryMatches.length > 0 && (
          <div>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-muted-foreground">Countries</h3>
            <div className="flex flex-wrap gap-2">
              {countryMatches.map((c) => (
                <Link
                  key={c.slug}
                  href={countryPath(c)}
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-border bg-card px-4 text-sm font-semibold text-foreground/85 shadow-sm transition-colors hover:border-emerald-500/40 hover:text-emerald-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:hover:text-emerald-400"
                >
                  <Globe2 className="size-4 text-emerald-600 dark:text-emerald-400" aria-hidden />
                  {c.name}
                </Link>
              ))}
            </div>
          </div>
        )}

        {nothingFound ? (
          <div className="flex items-center gap-2.5 rounded-2xl border border-dashed border-border px-4 py-6 text-sm text-muted-foreground">
            <SearchX className="size-4 shrink-0" aria-hidden />
            No universities match “{query.trim()}” yet. Our database grows over time — try a country instead, or use the standard GPA calculator.
          </div>
        ) : (
          groups.map((g, gi) => (
            <div key={g.country?.slug ?? `q-${gi}`}>
              {g.country && <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-muted-foreground">{g.country.name}</h3>}
              <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {g.unis.map((u) => {
                  const scale = u.scaleId ? getScale(u.scaleId) : undefined;
                  return (
                    <li key={u.slug} className="min-w-0">
                      <Link
                        href={universityPath(u)}
                        className="group flex h-full min-w-0 flex-col rounded-2xl border border-border bg-card p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:border-emerald-500/40 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                      >
                        <span className="flex items-center gap-2.5">
                          <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                            <GraduationCap className="size-4.5" aria-hidden />
                          </span>
                          <span className="min-w-0">
                            <span className="block truncate text-sm font-bold text-foreground/90 group-hover:text-emerald-600 dark:group-hover:text-emerald-400">
                              {u.shortName ?? u.name}
                            </span>
                            <span className="block truncate text-xs text-muted-foreground">{u.city}</span>
                          </span>
                        </span>
                        {u.shortName && u.name !== u.shortName && (
                          <span className="mt-2 block truncate text-xs text-muted-foreground">{u.name}</span>
                        )}
                        <span className="mt-2 inline-flex w-fit items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-medium">
                          {scale ? (
                            <span className="border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400">Verified: {scale.name}</span>
                          ) : (
                            <span className="border-border bg-muted text-muted-foreground">Manual scale selection</span>
                          )}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))
        )}
      </div>
    );
  }

  // ---- compact panel variant ------------------------------------------
  const nothing = q && uniMatches.length === 0 && countryMatches.length === 0;
  return (
    <div className="relative mx-auto w-full max-w-xl">
      <div className="relative">
        <Search className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" aria-hidden />
        <input
          id={id}
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search your university… e.g. Riphah, MIT, Oxford"
          aria-label="Search for your university"
          autoComplete="off"
          className="h-13 w-full rounded-2xl border border-border bg-card py-3.5 pl-12 pr-4 text-base text-foreground shadow-sm transition-all placeholder:text-muted-foreground/70 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
        />
      </div>

      {q !== "" && (
        <div className="absolute left-0 right-0 top-full z-30 mt-2 max-h-96 overflow-y-auto rounded-2xl border border-border bg-popover p-2 shadow-xl">
          {nothing ? (
            <p className="flex items-center gap-2.5 px-3 py-4 text-sm text-muted-foreground">
              <SearchX className="size-4 shrink-0" aria-hidden />
              No match for “{query.trim()}”. Browse all universities or use the standard calculator below.
            </p>
          ) : (
            <ul className="space-y-1">
              {countryMatches.map((c) => (
                <li key={`c-${c.slug}`}>
                  <Link
                    href={countryPath(c)}
                    className="flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-emerald-500/10 focus-visible:outline-none"
                  >
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                      <Globe2 className="size-4" aria-hidden />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold text-foreground/90">{c.name}</span>
                      <span className="block text-xs text-muted-foreground">Country GPA guide</span>
                    </span>
                    <ArrowRight className="size-4 shrink-0 text-muted-foreground/50" aria-hidden />
                  </Link>
                </li>
              ))}
              {uniMatches.slice(0, 6).map((u) => (
                <li key={u.slug} className="min-w-0">
                  <Link
                    href={universityPath(u)}
                    className="flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-emerald-500/10 focus-visible:outline-none"
                  >
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                      <Building2 className="size-4" aria-hidden />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold text-foreground/90">
                        {u.shortName ?? u.name} GPA Calculator
                      </span>
                      <span className="flex items-center gap-1 truncate text-xs text-muted-foreground">
                        <MapPin className="inline size-3" aria-hidden /> {getCountry(u.country)?.name}
                        {u.scaleId ? " · verified scale" : ""}
                      </span>
                    </span>
                    <ArrowRight className="size-4 shrink-0 text-muted-foreground/50" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
