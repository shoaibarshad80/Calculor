/**
 * AdSense-friendly advertisement placeholder.
 *
 * Guidelines baked into this component:
 * - Never place ads inside a calculator or over interactive controls.
 * - Ads must never look like buttons or mimic content.
 * - Reusable across positions: below hero, between calculator and content,
 *   between content sections, near the bottom of content.
 *
 * To go live: replace the placeholder box with your AdSense <ins> tag
 * (or any ad server snippet) and keep the data-ad-slot attribute.
 */
export function AdPlaceholder({
  slot,
  label = "Advertisement",
  size = "leaderboard",
  className = "",
}: {
  /** Optional slot id for the future ad unit. */
  slot?: string;
  label?: string;
  /** leaderboard ≈ 90px tall, rectangle ≈ 250px tall. */
  size?: "leaderboard" | "rectangle";
  className?: string;
}) {
  return (
    <div
      role="complementary"
      aria-label={label}
      data-ad-slot={slot}
      className={`flex min-h-[90px] w-full items-center justify-center rounded-2xl border border-dashed border-border bg-muted/40 ${
        size === "rectangle" ? "sm:min-h-[250px]" : ""
      } ${className}`}
    >
      <p className="select-none text-xs font-medium uppercase tracking-widest text-muted-foreground/60">
        {label}
      </p>
    </div>
  );
}
