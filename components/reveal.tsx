"use client";

import React from "react";
import { useReveal } from "@/lib/observe";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  /** Stagger, in visual order — each step delays the reveal by 80ms. */
  index?: number;
  /** Rendered element. Defaults to a div. */
  as?: "div" | "li" | "section" | "article" | "span";
};

/**
 * Thin client wrapper around useReveal so section components can stay server
 * components and just drop <Reveal> around the bits that should fade in.
 */
export default function Reveal({
  children,
  className = "",
  index = 0,
  as: Tag = "div",
}: RevealProps) {
  const ref = useReveal<HTMLElement>();

  return (
    <Tag
      ref={ref as never}
      className={`reveal ${className}`.trim()}
      style={{ "--reveal-delay": `${index * 80}ms` } as React.CSSProperties}
    >
      {children}
    </Tag>
  );
}
