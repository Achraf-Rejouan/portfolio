"use client";

import React from "react";
import SectionHeading from "./section-heading";
import RegisterRow from "./register-row";
import Reveal from "./reveal";
import { useSectionInView } from "@/lib/observe";

// The three bullets, verbatim — now register rows so About rhymes with Stack.
const facets = [
  {
    label: "Backend",
    body: "Spring Boot microservices, REST APIs, JPA, and secure OAuth2/PKCE flows.",
  },
  {
    label: "Systems",
    body: "Kafka event flows, Oracle XE schemas, Docker, and service integration.",
  },
  {
    label: "AI",
    body: "SBERT matching, hybrid ranking, explainability, and candidate analytics.",
  },
];

export default function About() {
  const { ref } = useSectionInView("About");

  return (
    <section id="about" ref={ref} className="w-full scroll-mt-28 mb-28 sm:mb-40">
      <div className="wrap">
        <SectionHeading eyebrow="01 / About">About me</SectionHeading>

        {/* Lead prose, indented to column 4 so it lines up with where the row
            content below begins — that alignment is the section's rhythm. */}
        <div className="grid-12">
          <Reveal className="col-span-12 md:col-span-9 md:col-start-4">
            <p className="max-w-measure text-lead leading-relaxed text-ink-muted">
              I&apos;m a final-year Information Systems Development student at ISET
              Zaghouan focused on backend engineering, distributed systems, and
              AI-integrated platforms. I build secure, event-driven applications
              with Spring Boot, Kafka, Keycloak, Oracle, and Angular, including{" "}
              <span className="text-ink">TalentMatcher</span>, an SBERT-powered
              recruitment platform with explainable hybrid scoring.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 sm:mt-16">
          {facets.map((facet, i) => (
            <Reveal key={facet.label} index={i}>
              <RegisterRow meta={facet.label}>
                <p className="text-lead text-ink">{facet.body}</p>
              </RegisterRow>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
