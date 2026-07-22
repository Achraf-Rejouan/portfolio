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
    <section id="home" ref={ref} className="w-full scroll-mt-24 mb-28 sm:mb-40">
      <div className="wrap">
        <p className="eyebrow">Achraf Rejouan / Software Developer</p>

        <div className="mt-8 grid-12 items-end gap-y-10">
          {/* Statement — leads, spans most of the width. */}
          <div className="col-span-12 lg:col-span-8">
            <h1 className="text-display text-ink">
              I build secure, event-driven backends.
            </h1>
          </div>

          {/* Portrait as a plain plate — no ring, no shadow, no emoji. The
              source is exactly 4:5 on pure white; the hairline frames it and
              the multiply overlay maps that white onto --paper so it reads as
              an intentional plate, not a cool rectangle. In dark mode the
              overlay would crush the photo, so it's hidden and the image is
              dimmed a touch instead. */}
          <div className="col-span-7 sm:col-span-4 lg:col-span-3 lg:col-start-10">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm border border-rule bg-paper-sunk">
              <Image
                src="/imageME.png"
                alt="Achraf Rejouan, software developer"
                fill
                priority
                quality={90}
                sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 60vw"
                className="object-cover object-center dark:brightness-90"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-paper mix-blend-multiply dark:hidden"
              />
            </div>
            <p className="eyebrow mt-3">Tunis, Tunisia</p>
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
