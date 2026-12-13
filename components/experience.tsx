"use client";

import React from "react";
import SectionHeading from "./section-heading";
import RegisterRow from "./register-row";
import Reveal from "./reveal";
import { credentialsData, experiencesData } from "@/lib/data";
import { useSectionInView } from "@/lib/observe";

export default function Experience() {
  const { ref } = useSectionInView("Experience");

  return (
    <section
      id="experience"
      ref={ref}
      className="w-full scroll-mt-28 mb-20 sm:mb-40"
    >
      <div className="wrap">
        <SectionHeading eyebrow="04 / Background">Background</SectionHeading>

        <div>
          {experiencesData.map((item, i) => (
            <Reveal key={item.title} index={i}>
              <RegisterRow meta={item.date} icon={item.icon}>
                <h3 className="text-title-sm text-ink">{item.title}</h3>
                <p className="mt-1 text-body text-ink-muted">{item.location}</p>
                <p className="mt-3 max-w-measure text-body leading-relaxed text-ink-muted">
                  {item.description}
                </p>
              </RegisterRow>
            </Reveal>
          ))}

          {/* Credentials close the section on the same register rhythm, so they
              read as part of Background rather than a section of their own. */}
          {credentialsData.map((group, i) => (
            <Reveal key={group.meta} index={experiencesData.length + i}>
              <RegisterRow meta={group.meta}>
                <ul className="flex flex-wrap gap-x-6 gap-y-2">
                  {group.items.map((item) => (
                    <li key={item} className="text-body text-ink">
                      {item}
                    </li>
                  ))}
                </ul>
              </RegisterRow>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
