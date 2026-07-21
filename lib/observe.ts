"use client";

import { useEffect, useRef } from "react";
import { useActiveSectionContext } from "@/context/active-section-context";
import type { SectionName } from "./types";

/**
 * Scroll-reveal. Adds `.reveal-in` the first time the element enters the
 * viewport, then stops watching it. Pair with the `.reveal` class (or the
 * <Reveal> wrapper) so the element starts hidden and transitions in.
 *
 * Reduced motion is handled entirely in CSS: the `.reveal` rules collapse to
 * their final state under `prefers-reduced-motion`, so nothing special is
 * needed here.
 */
export function useReveal<T extends HTMLElement = HTMLDivElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // No IntersectionObserver (very old browsers): reveal immediately rather
    // than leaving content stuck at opacity 0.
    if (typeof IntersectionObserver === "undefined") {
      el.classList.add("reveal-in");
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal-in");
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.1 }
    );

    io.observe(el);
    return () => io.disconnect();
  }, []);

  return ref;
}

/**
 * Scrollspy that drives the active nav item. Rewritten from the old
 * threshold-based hook, which could never fire for a section taller than the
 * viewport — a real problem now that sections are taller. Instead a band across
 * the vertical middle of the viewport (`rootMargin`) decides which section is
 * "current". Returns `{ ref }` to stay a drop-in replacement for the old hook.
 */
export function useSectionInView(
  sectionName: SectionName,
  rootMargin = "-45% 0px -45% 0px"
) {
  const ref = useRef<HTMLElement>(null);
  const { setActiveSection, timeOfLastClick } = useActiveSectionContext();

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          // Suppress the observer briefly after a nav click so the smooth-scroll
          // doesn't fight the user's intended target mid-flight.
          if (entry.isIntersecting && Date.now() - timeOfLastClick > 1000) {
            setActiveSection(sectionName);
          }
        }
      },
      { rootMargin }
    );

    io.observe(el);
    return () => io.disconnect();
  }, [sectionName, rootMargin, setActiveSection, timeOfLastClick]);

  return { ref };
}
