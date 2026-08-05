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
          intro="A few things I've built end to end — backend systems, a real-time app, and an AI-assisted platform."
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
