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
      className="relative mb-28 flex min-h-[calc(100svh-4rem)] w-full flex-col overflow-hidden scroll-mt-24 sm:mb-40 sm:min-h-[calc(100svh-5rem)]"
    >
      {/* Text column — vertically centered in the full-screen hero. z-10 so
          it stays above the portrait, which follows it in the DOM. */}
      <div className="wrap relative z-10 flex flex-1 flex-col justify-center">
        <p className="eyebrow">Achraf Rejouan / Software Developer</p>

        <div className="mt-8 grid-12 items-end gap-y-10">
          {/* Statement — leads, spans most of the width; on large screens it
              may run slightly into the portrait's column. Intentional. */}
          <div className="col-span-12 lg:col-span-8">
            <h1 className="text-display text-ink">
              I build secure, event-driven backends.
            </h1>
          </div>
        </div>

        <p className="mt-10 max-w-measure text-lead leading-relaxed text-ink-muted">
          Spring Boot microservices, Kafka event streaming, and AI-integrated
          platforms — for teams that need systems to stay correct under load, not
          just pass a demo. Final-year Information Systems Development student at
          ISET Zaghouan, Tunisia.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
          <Link
            href="#contact"
            onClick={() => {
              setActiveSection("Contact");
              setTimeOfLastClick(Date.now());
            }}
            className="group inline-flex items-center gap-2 rounded-sm bg-ink px-6 py-3 text-body text-paper transition-colors duration-1 hover:bg-accent hover:text-accent-contrast"
          >
            Get in touch
            <BsArrowRight
              className="transition-transform duration-1 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>

          <a
            href="/CV.pdf"
            download
            className="group inline-flex items-center gap-2 rounded-sm border border-rule-strong px-6 py-3 text-body text-ink transition-colors duration-1 hover:border-accent hover:text-accent"
          >
            Download CV
            <HiDownload
              className="transition-transform duration-1 group-hover:translate-y-0.5"
              aria-hidden="true"
            />
          </a>

          <span aria-hidden="true" className="hidden h-4 w-px bg-rule sm:block" />

          <a
            href="https://www.linkedin.com/in/achraf-rejouan/"
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline text-body text-ink"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/Achraf-Rejouan"
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline text-body text-ink"
          >
            GitHub
          </a>
        </div>
      </div>

      {/* Portrait — grounded editorial figure. Aspect-true box anchored to
          the section's bottom edge and pushed slightly past it (the section's
          overflow-hidden crops it), so the shoulders genuinely bleed off the
          bottom; a touch past the right edge too on md+. On md+ the figure
          runs the full hero height over the right half of the grid, slightly
          under the headline's column — that overlap is intentional, and
          pointer-events-none keeps the text column clickable. On mobile it
          sits in normal flow below the CTAs, right-anchored, so it can never
          cover text. The glow lives inside the box so it tracks the figure,
          and .hero-cut fades the source file's hard left shoulder edge. */}
      <div className="pointer-events-none relative h-[42svh] w-full shrink-0 md:absolute md:inset-0 md:h-auto">
        <div className="hero-cut absolute -bottom-[4%] right-0 aspect-[4/5] h-[104%] md:-bottom-[3%] md:right-[-2%] md:h-[103%]">
          <div aria-hidden="true" className="hero-glow absolute inset-0" />
          <Image
            src="/imageME_cutout.png"
            alt="Achraf Rejouan, software developer"
            fill
            priority
            quality={90}
            sizes="(min-width: 768px) 55vw, 90vw"
            className="object-contain object-bottom"
          />
        </div>
      </div>
    </section>
  );
}
