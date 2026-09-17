/**
 * One-off codemod: add dark-mode support to the existing calculator components
 * by mapping light-only utility classes to theme-token equivalents.
 * Variant-prefixed (hover:, sm:…) and opacity-suffixed classes are skipped by
 * the regex lookarounds and handled explicitly where needed.
 */
const fs = require("fs");

const FILES = [
  "/home/z/my-project/src/components/calcs-a.tsx",
  "/home/z/my-project/src/components/calcs-b.tsx",
  "/home/z/my-project/src/components/calcs-c.tsx",
  "/home/z/my-project/src/lib/calc-content-a.tsx",
  "/home/z/my-project/src/lib/calc-content-b.tsx",
];

// Explicit multi-word replacements first (applied as plain string replaces).
const EXPLICIT = [
  // BMI category chips (calcs-b)
  ["bg-amber-100 text-amber-800 border-amber-200", "bg-amber-400/15 text-amber-600 dark:text-amber-400 border-amber-500/30"],
  ["bg-emerald-100 text-emerald-800 border-emerald-200", "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30"],
  ["bg-orange-100 text-orange-800 border-orange-200", "bg-orange-400/15 text-orange-600 dark:text-orange-400 border-orange-500/30"],
  ["bg-red-100 text-red-800 border-red-200", "bg-red-500/15 text-red-600 dark:text-red-400 border-red-500/30"],
  // table row hover (calcs-a, calcs-c)
  ["hover:bg-emerald-50/40", "hover:bg-emerald-500/10"],
];

// Bare-token replacements: (?<![\w:./-])TOKEN(?![\w./-])
const TOKENS = [
  ["bg-white", "bg-card"],
  ["bg-slate-50", "bg-muted/60"],
  ["bg-slate-100", "bg-muted"],
  ["bg-slate-200", "bg-muted"],
  ["text-slate-900", "text-foreground"],
  ["text-slate-800", "text-foreground"],
  ["text-slate-700", "text-foreground/90"],
  ["text-slate-600", "text-foreground/80"],
  ["text-slate-500", "text-muted-foreground"],
  ["text-slate-400", "text-muted-foreground/90"],
  ["text-slate-300", "text-muted-foreground/70"],
  ["border-slate-200", "border-border"],
  ["border-slate-300", "border-border"],
  ["border-slate-100", "border-border/70"],
  ["divide-slate-100", "divide-border/70"],
  ["text-red-600", "text-red-600 dark:text-red-400"],
  ["hover:bg-red-50", "hover:bg-red-500/10"],
  ["border-emerald-200", "border-emerald-500/30"],
  ["border-emerald-100", "border-emerald-500/20"],
  ["text-emerald-700", "text-emerald-600 dark:text-emerald-400"],
];

for (const file of FILES) {
  let src = fs.readFileSync(file, "utf8");
  const counts = [];
  for (const [from, to] of EXPLICIT) {
    const n = src.split(from).length - 1;
    if (n) { src = src.split(from).join(to); counts.push(`${from}→${to} x${n}`); }
  }
  for (const [token, to] of TOKENS) {
    const re = new RegExp(`(?<![\\w:./-])${token}(?![\\w./-])`, "g");
    const n = (src.match(re) || []).length;
    if (n) { src = src.replace(re, to); counts.push(`${token}→${to} x${n}`); }
  }
  fs.writeFileSync(file, src);
  console.log(`\n== ${file.split("/").pop()} ==`);
  counts.forEach((c) => console.log("  " + c));
}
console.log("\nDone.");
