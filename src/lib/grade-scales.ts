/**
 * Grade-scale registry.
 *
 * IMPORTANT POLICY: only scales that are publicly documented by an official
 * source (a university registrar, a national education authority, or a widely
 * documented general standard) may be listed here. Every scale carries its
 * source and the date it was last verified. University-specific scales must
 * NEVER be invented or approximated — if a university has no verified scale,
 * it gets `scaleId: null` in universities.ts and the UI shows an honest
 * fallback message with manual scale selection.
 */

export interface GradeBand {
  /** Display label of the grade, e.g. "A", "A−", "O". */
  label: string;
  /** Grade point value the band is worth. */
  point: number;
  /** For percentage-entry scales: lowest marks (inclusive) that earn this band. */
  min?: number;
  /** For percentage-entry scales: highest marks (inclusive) that earn this band. */
  max?: number;
}

export interface GradeScale {
  id: string;
  name: string;
  /** How users enter a grade for one course. */
  entry: "letter" | "percent" | "number";
  /** Maximum GPA value on this scale. */
  max: number;
  bands: GradeBand[];
  /** Where the scale comes from — shown to users for transparency. */
  source: string;
  sourceUrl?: string;
  /** Date the scale was last checked against the source (ISO). */
  lastVerified: string;
  note?: string;
  /** Country slugs where this scale is a common national default. */
  regions?: string[];
}

/** The most common unweighted US letter scale — a general standard, not attributed to one school. */
export const US_4_0: GradeScale = {
  id: "us-4.0",
  name: "Standard US 4.0 scale",
  entry: "letter",
  max: 4,
  bands: [
    { label: "A", point: 4.0 },
    { label: "A−", point: 3.7 },
    { label: "B+", point: 3.3 },
    { label: "B", point: 3.0 },
    { label: "B−", point: 2.7 },
    { label: "C+", point: 2.3 },
    { label: "C", point: 2.0 },
    { label: "C−", point: 1.7 },
    { label: "D+", point: 1.3 },
    { label: "D", point: 1.0 },
    { label: "F", point: 0.0 },
  ],
  source: "Standard unweighted US 4.0 letter scale (most common variant)",
  lastVerified: "2026-09-14",
  note: "Some institutions tweak the values (e.g. A− = 3.67 or A+ = 4.3). Always confirm the exact table with your school's registrar.",
  regions: ["usa", "canada", "uae"],
};

/**
 * MIT internal 5.0 scale.
 * VERIFIED from the MIT Office of the Registrar, "Calculating GPA":
 * A = 5, B = 4, C = 3, D = 2, F = 0 (O also 0).
 */
export const MIT_5_0: GradeScale = {
  id: "mit-5.0",
  name: "MIT 5.0 scale",
  entry: "letter",
  max: 5,
  bands: [
    { label: "A", point: 5.0 },
    { label: "B", point: 4.0 },
    { label: "C", point: 3.0 },
    { label: "D", point: 2.0 },
    { label: "F", point: 0.0 },
    { label: "O", point: 0.0 },
  ],
  source: "MIT Office of the Registrar — “Calculating GPA”",
  sourceUrl: "https://registrar.mit.edu",
  lastVerified: "2026-09-14",
  note: "MIT's internal GPA is calculated on a 5.0 scale. Passing grades below D, and first-semester hidden grades, are not shown here.",
};

/**
 * UGC (India) 10-point scale under the Choice Based Credit System — the
 * national framework adopted by Indian universities.
 */
export const UGC_IN_10: GradeScale = {
  id: "ugc-in-10",
  name: "UGC 10-point scale (India, CBCS)",
  entry: "letter",
  max: 10,
  bands: [
    { label: "O", point: 10 },
    { label: "A+", point: 9 },
    { label: "A", point: 8 },
    { label: "B+", point: 7 },
    { label: "B", point: 6 },
    { label: "C", point: 5 },
    { label: "P", point: 4 },
    { label: "F", point: 0 },
  ],
  source: "University Grants Commission (India) — Choice Based Credit System framework",
  lastVerified: "2026-09-14",
  note: "Individual universities may publish small variations of the national framework — check your institution's ordinances.",
  regions: ["india"],
};

export const GRADE_SCALES: GradeScale[] = [US_4_0, MIT_5_0, UGC_IN_10];

export function getScale(id: string): GradeScale | undefined {
  return GRADE_SCALES.find((s) => s.id === id);
}

/** Default scale for a country slug, if one is registered as a regional default. */
export function defaultScaleForCountry(countrySlug: string): GradeScale | undefined {
  return GRADE_SCALES.find((s) => s.regions?.includes(countrySlug));
}

/** Look up the grade point for a letter label on a scale. */
export function pointForLabel(scale: GradeScale, label: string): number | null {
  const band = scale.bands.find((b) => b.label === label);
  return band ? band.point : null;
}

/** Look up the grade point for a percentage mark on a percent-entry scale. */
export function pointForPercent(scale: GradeScale, percent: number): number | null {
  for (const b of scale.bands) {
    if (b.min !== undefined && b.max !== undefined && percent >= b.min && percent <= b.max) {
      return b.point;
    }
  }
  return null;
}

/** Option list for a letter/number scale dropdown. */
export function scaleOptions(scale: GradeScale): { value: string; label: string }[] {
  return scale.bands.map((b) => ({
    value: b.label,
    label: scale.entry === "percent" ? b.label : `${b.label} (${b.point} GP)`,
  }));
}
