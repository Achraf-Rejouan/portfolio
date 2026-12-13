"use client";

import Image from "next/image";
import React from "react";
import Link from "next/link";
import { BsArrowRight } from "react-icons/bs";
import { HiDownload } from "react-icons/hi";
import { useSectionInView } from "@/lib/observe";
import { useActiveSectionContext } from "@/context/active-section-context";

export default function Intro() {
  const { ref } = useSectionInView("Home");
  const { setActiveSection, setTimeOfLastClick } = useActiveSectionContext();

  return (
    <section
      id="home"
      ref={ref}
      className="relative mb-20 flex min-h-[calc(100svh-4rem)] w-full flex-col overflow-hidden scroll-mt-24 sm:mb-40 sm:min-h-[calc(100svh-5rem)]"
    >
      {/* Portrait, mobile only — a small, centred, contained plate in normal
          flow above the text. No bleed, no mask, no absolute offsets, so it
          can never overflow the viewport or cover the headline/CTAs. */}
      <div className="mx-auto mb-8 mt-2 w-[56vw] max-w-[13rem] shrink-0 md:hidden">
        <div className="relative aspect-[4/5]">
          <div aria-hidden="true" className="hero-glow absolute inset-0" />
          <Image
            src="/imageME_cutout.png"
            alt="Achraf Rejouan, software developer"
            fill
            priority
            quality={90}
            sizes="56vw"
            className="object-contain object-bottom"
          />
        </div>
      </div>

      {/* Text column — top-aligned on mobile (under the photo), vertically
          centred in the full-screen hero on md+. z-10 keeps it above the
          absolute desktop portrait. */}
      <div className="wrap relative z-10 flex flex-1 flex-col justify-start md:justify-center">
        <p className="eyebrow">Achraf Rejouan / Full-Stack Developer</p>

        <div className="mt-6 grid-12 items-end gap-y-10 sm:mt-8">
          {/* Statement — leads, spans most of the width; on large screens it
              may run slightly into the portrait's column. Intentional. */}
          <div className="col-span-12 lg:col-span-8">
            <h1 className="text-display text-ink">
              I build full-stack web systems — and backends that hold up under
              failure.
            </h1>
          </div>
        </div>

        <p className="hero-lead mt-6 max-w-measure text-lead leading-relaxed text-ink-muted sm:mt-10">
          Full-stack developer in Tunisia. Licence Appliquée en Informatique
          (Excellent, 2026) from ISET Zaghouan, now in the ISID master&apos;s,
          with two internships at Arabsoft. I build event-driven Java and Spring
          Boot systems on Kafka and PostgreSQL, and Symfony and Laravel
          services, verified under load and crash injection rather than
          asserted.
        </p>

        {/* On mobile: the two primary CTAs share one full-width row, the socials
            a row beneath. On sm+ the wrappers collapse (display: contents) so
            everything flows into one flex-wrap row, exactly as before. */}
        <div className="hero-actions mt-8 flex flex-col gap-5 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6 sm:gap-y-4">
          <div className="flex gap-3 sm:contents">
            <Link
              href="#contact"
              onClick={() => {
                setActiveSection("Contact");
                setTimeOfLastClick(Date.now());
              }}
              className="group inline-flex min-h-11 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-sm bg-ink px-5 py-3 text-body text-paper transition-colors duration-1 hover:bg-accent hover:text-accent-contrast sm:flex-none sm:px-6"
            >
              Get in touch
              <BsArrowRight
                className="transition-transform duration-1 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>

            <a
              href="/CV.pdf"
              download="Achraf-Rejouan-CV.pdf"
              className="group inline-flex min-h-11 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-sm border border-rule-strong px-5 py-3 text-body text-ink transition-colors duration-1 hover:border-accent hover:text-accent sm:flex-none sm:px-6"
            >
              Download CV
              <HiDownload
                className="transition-transform duration-1 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>

          <span aria-hidden="true" className="hidden h-4 w-px bg-rule sm:block" />

          <div className="flex items-center gap-6 sm:contents">
            <a
              href="https://www.linkedin.com/in/achraf-rejouan/"
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline inline-flex min-h-11 items-center text-body text-ink"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/Achraf-Rejouan"
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline inline-flex min-h-11 items-center text-body text-ink"
            >
              GitHub
            </a>
          </div>
        </div>
      </div>

      {/* Portrait, md+ only — the grounded editorial figure. Aspect-true box
          anchored to the section's bottom edge and pushed slightly past it (the
          section's overflow-hidden crops it), so the shoulders genuinely bleed
          off the bottom, a touch past the right edge too. It runs the full hero
          height over the right half of the grid, slightly under the headline's
          column — that overlap is intentional, and pointer-events-none keeps
          the text column clickable. The glow tracks the figure; .hero-cut fades
          the source file's hard left shoulder edge. */}
      <div className="pointer-events-none hidden md:absolute md:inset-0 md:block">
        <div className="hero-cut absolute -bottom-[3%] right-[-2%] aspect-[4/5] h-[103%]">
          <div aria-hidden="true" className="hero-glow absolute inset-0" />
          <Image
            src="/imageME_cutout.png"
            alt="Achraf Rejouan, software developer"
            fill
            priority
            quality={90}
            sizes="55vw"
            className="object-contain object-bottom"
          />
        </div>
      </div>
    </section>
  );
}
