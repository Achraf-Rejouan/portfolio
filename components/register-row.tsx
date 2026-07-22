import React from "react";

type RegisterRowProps = {
  /** Mono meta for the narrow left column — a date, category, or index. */
  meta: React.ReactNode;
  /** Optional small glyph before the meta (e.g. an experience icon). */
  icon?: React.ReactNode;
  /** Row content — occupies the wide right column. */
  children: React.ReactNode;
  className?: string;
};

/**
 * The signature primitive of the redesign: a hairline row with mono meta in a
 * narrow left column and content in a wide right column. Skills and Experience
 * are both built from it, which is what makes those sections read as one system
 * rather than two separately-styled lists. Collapses to a stack on mobile.
 */
export default function RegisterRow({
  meta,
  icon,
  children,
  className = "",
}: RegisterRowProps) {
  return (
    <div
      className={`rule-b grid grid-cols-1 gap-2 py-6 sm:grid-cols-12 sm:gap-col sm:py-8 ${className}`.trim()}
    >
      <div className="flex items-center gap-2 sm:col-span-3">
        {icon ? (
          <span className="text-ink" aria-hidden="true">
            {icon}
          </span>
        ) : null}
        <span className="eyebrow">{meta}</span>
      </div>
      <div className="text-left sm:col-span-9">{children}</div>
    </div>
  );
}
