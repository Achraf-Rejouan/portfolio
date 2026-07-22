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
      className="relative w-full scroll-mt-24 mb-28 sm:mb-40"
    >
      {/* Portrait — full-bleed editorial figure, not a plate. Transparent
          cutout sitting directly on the page: no frame, no well, no radius.
          Mobile: in normal flow above the headline, right-anchored. md+:
          absolute over the right five columns, pulled up past the body's
          top padding so the head bleeds off the viewport top, flush right,
          shoulders anchored to (and cropped by) the section's bottom edge.
          pointer-events-none keeps the overlapped headline area clickable. */}
      <div className="pointer-events-none relative h-80 w-full sm:h-96 md:absolute md:-top-20 md:bottom-0 md:right-0 md:h-auto md:w-1/2 lg:w-5/12">
        {/* Aspect-true figure box anchored bottom-right. On md+ it runs 118%
            of the container's height, so the crown bleeds off the viewport
            top without object-cover's runaway zoom (the container's aspect
            varies with content height; the figure's must not). Shoulders span
            the full source width, so right-0 puts them flush against the
            viewport edge. The glow lives inside so it tracks the figure at
            every breakpoint (a full-container glow read as a gray panel on
            mobile), and the .hero-cut mask fades glow and figure together. */}
        <div className="hero-cut absolute bottom-0 right-0 aspect-[4/5] h-full md:right-16 md:h-[105%]">
          <div aria-hidden="true" className="hero-glow absolute inset-0" />
          <Image
            src="/imageME_cutout.png"
            alt="Achraf Rejouan, software developer"
            fill
            priority
            quality={90}
            sizes="(min-width: 768px) 45vw, 80vw"
            className="object-contain object-bottom"
          />
        </div>
        <p className="eyebrow absolute bottom-4 left-4 md:left-6">
          Tunis, Tunisia
        </p>
      </div>

      <div className="wrap relative">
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
    </section>
  );
}
