"use client";

import React from "react";
import SectionHeading from "./section-heading";
import { projectsData } from "@/lib/data";
import Project from "./project";
import { useSectionInView } from "@/lib/observe";

export default function Projects() {
  const { ref } = useSectionInView("Projects");

  return (
    <section
      id="projects"
      ref={ref}
      className="w-full scroll-mt-28 mb-20 sm:mb-40"
    >
      <div className="wrap">
        <SectionHeading
          eyebrow="02 / Selected work"
          intro="Three flagship systems that trace a deliberate arc — distributed architecture, backend correctness under failure, and data engineering end to end — followed by supporting work."
        >
          Selected work
        </SectionHeading>

        <div className="flex flex-col gap-20 sm:gap-28">
          {projectsData.map((project, i) => (
            <Project key={project.title} index={i} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
}
