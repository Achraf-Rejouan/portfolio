import React from "react";

type SectionHeadingProps = {
  /** The heading text. */
  children: React.ReactNode;
  /** Small mono label above the heading, e.g. "02 / Selected work". */
  eyebrow?: string;
  /** Optional lead paragraph under the heading, capped at the prose measure. */
  intro?: React.ReactNode;
};

/**
 * The register section header: a hairline rule, an optional mono eyebrow, the
 * heading at display scale, and an optional intro. Alignment is inherited, so it
 * reads centered inside the (still centered) legacy sections and left-aligned
 * once a section adopts the grid — no per-context variant needed.
 */
export default function SectionHeading({
  children,
  eyebrow,
  intro,
}: SectionHeadingProps) {
  return (
    <header className="rule-t pt-6 sm:pt-8 mb-10 sm:mb-14">
      {eyebrow ? <p className="eyebrow mb-4 sm:mb-5">{eyebrow}</p> : null}
      <h2 className="text-heading text-ink">{children}</h2>
      {intro ? (
        <p className="mt-5 max-w-measure text-lead leading-relaxed text-ink-muted">
          {intro}
        </p>
      ) : null}
    </header>
  );
}
