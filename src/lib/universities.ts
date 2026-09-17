/**
 * University database.
 *
 * POLICY (important):
 * - Only REAL universities with factual, public metadata (name, country, city,
 *   website) are listed. Never generate fake records at scale.
 * - `scaleId` is set ONLY when the university's grading scale is verified from
 *   an official source (registrar pages, official handbooks, or the national
 *   framework the university is required to follow). Everything else must stay
 *   `null` — the UI then shows an honest fallback with manual scale selection.
 * - To add university #N+1: append one object here. Pages, search, sitemap and
 *   the directory pick it up automatically.
 */

export interface Country {
  slug: string;
  name: string;
  /** Short, hedged summary of how grading commonly works there. */
  gradingNote: string;
}

export interface University {
  slug: string;
  name: string;
  shortName?: string;
  country: string; // Country.slug
  city?: string;
  website?: string;
  /** Verified scale id — or null when not verified from an official source. */
  scaleId: string | null;
  /** Optional one-line note shown on the university page. */
  note?: string;
  /** Search aliases: abbreviations and common short names. */
  aliases: string[];
}

export const COUNTRIES: Country[] = [
  {
    slug: "pakistan",
    name: "Pakistan",
    gradingNote:
      "Most Pakistani universities follow a semester system under Higher Education Commission (HEC) guidelines and report GPA on a 4.0 or 5.0 scale. Exact mark-to-grade-point tables differ between institutions, so always confirm with your own university's handbook.",
  },
  {
    slug: "usa",
    name: "USA",
    gradingNote:
      "US institutions overwhelmingly use letter grades mapped to a 4.0 scale, most commonly with plus/minus values (A = 4.0, A− = 3.7, B+ = 3.3 …). A few schools publish small variations, and some — like MIT — use an entirely different internal scale.",
  },
  {
    slug: "uk",
    name: "UK",
    gradingNote:
      "UK universities generally do not use GPA internally. Undergraduate results are expressed as degree classifications — First (70%+), Upper Second (60–69%), Lower Second (50–59%) and Third (40–49%). If you need a GPA for an application, use our standard calculator with a conversion scale your target institution accepts.",
  },
  {
    slug: "canada",
    name: "Canada",
    gradingNote:
      "Canadian grading varies by province and institution: some use a 4.0 scale, others 4.33, percentage grades, or letter bands. Check your institution's calendar for the exact table before converting.",
  },
  {
    slug: "australia",
    name: "Australia",
    gradingNote:
      "Many Australian universities use a 7-point scale (High Distinction, Distinction, Credit, Pass, Fail) while others use different bands or GPA weightings. Exact conversions are institution-specific.",
  },
  {
    slug: "india",
    name: "India",
    gradingNote:
      "Indian universities following the UGC Choice Based Credit System report grades on a 10-point scale (O, A+, A, B+ …) and often quote CGPA. Many also publish their own CGPA-to-percentage conversion formula, so treat generic conversions as estimates.",
  },
  {
    slug: "uae",
    name: "UAE",
    gradingNote:
      "Universities in the UAE commonly use the 4.0 letter scale, with some American-curriculum institutions using a 4.0 plus/minus variant. Always confirm the precise table with your registrar.",
  },
  {
    slug: "saudi-arabia",
    name: "Saudi Arabia",
    gradingNote:
      "Saudi universities commonly use a 5.0 scale (A+ = 5) or a 4.0 scale depending on the institution. Verify the exact grade points in your university's academic regulations.",
  },
];

export const UNIVERSITIES: University[] = [
  // ---- Pakistan -----------------------------------------------------------
  {
    slug: "riphah-international-university",
    name: "Riphah International University",
    shortName: "Riphah",
    country: "pakistan",
    city: "Islamabad",
    website: "https://www.riphah.edu.pk",
    scaleId: null,
    aliases: ["riphah", "riu", "riphah international"],
  },
  {
    slug: "university-of-punjab",
    name: "University of the Punjab",
    shortName: "Punjab University",
    country: "pakistan",
    city: "Lahore",
    website: "https://www.pu.edu.pk",
    scaleId: null,
    aliases: ["punjab university", "pu", "pu lahore", "university of punjab", "panjab university"],
  },
  {
    slug: "nust",
    name: "National University of Sciences & Technology",
    shortName: "NUST",
    country: "pakistan",
    city: "Islamabad",
    website: "https://nust.edu.pk",
    scaleId: null,
    aliases: ["nust", "national university of sciences and technology"],
  },
  {
    slug: "comsats-university-islamabad",
    name: "COMSATS University Islamabad",
    shortName: "COMSATS",
    country: "pakistan",
    city: "Islamabad",
    website: "https://www.comsats.edu.pk",
    scaleId: null,
    aliases: ["comsats", "cui"],
  },
  {
    slug: "uet-lahore",
    name: "University of Engineering and Technology, Lahore",
    shortName: "UET Lahore",
    country: "pakistan",
    city: "Lahore",
    website: "https://uet.edu.pk",
    scaleId: null,
    aliases: ["uet", "uet lahore", "university of engineering and technology"],
  },
  // ---- USA ----------------------------------------------------------------
  {
    slug: "harvard-university",
    name: "Harvard University",
    country: "usa",
    city: "Cambridge, MA",
    website: "https://www.harvard.edu",
    scaleId: null,
    note: "Harvard's schools describe grades on the familiar US letter system, but the university does not publish one official GPA table for all schools. Select the standard 4.0 scale manually, or confirm the exact values with your school's registrar.",
    aliases: ["harvard", "harvard college", "harvard university"],
  },
  {
    slug: "massachusetts-institute-of-technology",
    name: "Massachusetts Institute of Technology",
    shortName: "MIT",
    country: "usa",
    city: "Cambridge, MA",
    website: "https://web.mit.edu",
    scaleId: "mit-5.0",
    aliases: ["mit", "massachusetts institute of technology"],
  },
  {
    slug: "stanford-university",
    name: "Stanford University",
    country: "usa",
    city: "Stanford, CA",
    website: "https://www.stanford.edu",
    scaleId: null,
    aliases: ["stanford", "leland stanford"],
  },
  {
    slug: "university-of-california-berkeley",
    name: "University of California, Berkeley",
    shortName: "UC Berkeley",
    country: "usa",
    city: "Berkeley, CA",
    website: "https://www.berkeley.edu",
    scaleId: null,
    aliases: ["uc berkeley", "berkeley", "cal", "university of california"],
  },
  // ---- UK -----------------------------------------------------------------
  {
    slug: "university-of-oxford",
    name: "University of Oxford",
    shortName: "Oxford",
    country: "uk",
    city: "Oxford",
    website: "https://www.ox.ac.uk",
    scaleId: null,
    note: "Oxford awards UK degree classifications (First, Upper Second, Lower Second, Third) rather than a GPA. Use the standard calculator with whichever conversion scale your target institution accepts.",
    aliases: ["oxford", "oxford university", "oxbridge"],
  },
  {
    slug: "university-of-cambridge",
    name: "University of Cambridge",
    shortName: "Cambridge",
    country: "uk",
    city: "Cambridge",
    website: "https://www.cam.ac.uk",
    scaleId: null,
    note: "Cambridge uses UK degree classifications rather than a GPA. Use the standard calculator with a conversion scale accepted by the institution requesting your GPA.",
    aliases: ["cambridge", "cambridge university", "oxbridge"],
  },
  {
    slug: "imperial-college-london",
    name: "Imperial College London",
    shortName: "Imperial",
    country: "uk",
    city: "London",
    website: "https://www.imperial.ac.uk",
    scaleId: null,
    aliases: ["imperial", "ic london"],
  },
  // ---- Canada -------------------------------------------------------------
  {
    slug: "university-of-toronto",
    name: "University of Toronto",
    shortName: "U of T",
    country: "canada",
    city: "Toronto",
    website: "https://www.utoronto.ca",
    scaleId: null,
    aliases: ["uoft", "toronto", "university of toronto"],
  },
  // ---- Australia ----------------------------------------------------------
  {
    slug: "university-of-melbourne",
    name: "University of Melbourne",
    country: "australia",
    city: "Melbourne",
    website: "https://www.unimelb.edu.au",
    scaleId: null,
    aliases: ["melbourne", "unimelb"],
  },
  // ---- India --------------------------------------------------------------
  {
    slug: "university-of-delhi",
    name: "University of Delhi",
    shortName: "DU",
    country: "india",
    city: "Delhi",
    website: "https://www.du.ac.in",
    scaleId: "ugc-in-10",
    aliases: ["du", "delhi university", "university of delhi"],
  },
  {
    slug: "iit-delhi",
    name: "Indian Institute of Technology, Delhi",
    shortName: "IIT Delhi",
    country: "india",
    city: "New Delhi",
    website: "https://home.iitd.ac.in",
    scaleId: null,
    note: "IITs use relative grading systems defined by each institute rather than the standard UGC table. Enter your grades with the scale your institute's academic office provides.",
    aliases: ["iit delhi", "iitd", "iit"],
  },
  // ---- UAE ----------------------------------------------------------------
  {
    slug: "khalifa-university",
    name: "Khalifa University",
    country: "uae",
    city: "Abu Dhabi",
    website: "https://www.ku.ac.ae",
    scaleId: null,
    aliases: ["khalifa", "ku abu dhabi"],
  },
  // ---- Saudi Arabia -------------------------------------------------------
  {
    slug: "kfupm",
    name: "King Fahd University of Petroleum & Minerals",
    shortName: "KFUPM",
    country: "saudi-arabia",
    city: "Dhahran",
    website: "https://www.kfupm.edu.sa",
    scaleId: null,
    aliases: ["kfupm", "king fahd university"],
  },
];

export function getUniversity(slug: string): University | undefined {
  return UNIVERSITIES.find((u) => u.slug === slug);
}

export function getCountry(slug: string): Country | undefined {
  return COUNTRIES.find((c) => c.slug === slug);
}

export function universitiesByCountry(countrySlug: string): University[] {
  return UNIVERSITIES.filter((u) => u.country === countrySlug);
}

export function universityPath(u: University): string {
  return `/gpa-calculator/${u.slug}`;
}

export function countryPath(c: Country): string {
  return `/gpa-calculator/${c.slug}`;
}
