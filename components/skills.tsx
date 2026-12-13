"use client";

import React from "react";
import SectionHeading from "./section-heading";
import RegisterRow from "./register-row";
import Reveal from "./reveal";
import { skillsData } from "@/lib/data";
import { useSectionInView } from "@/lib/observe";

export default function Skills() {
  const { ref } = useSectionInView("Skills");

  return (
    <section
      id="skills"
      ref={ref}
      className="w-full scroll-mt-28 mb-20 sm:mb-40"
    >
      <div className="wrap">
        <SectionHeading
          eyebrow="03 / Stack"
          intro="The tools I build with, grouped by depth rather than alphabetically, with what I would defend in an interview first."
        >
          Stack
        </SectionHeading>

        <div>
          {skillsData.map((category, i) => (
            <Reveal key={category.title} index={i}>
              <RegisterRow meta={category.title}>
                <ul className="flex flex-wrap gap-x-6 gap-y-2">
                  {category.skills.map((skill) => (
                    <li key={skill} className="text-lead text-ink">
                      {skill}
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
