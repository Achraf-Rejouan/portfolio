"use client";

import React from "react";
import SectionHeading from "./section-heading";
import RegisterRow from "./register-row";
import Reveal from "./reveal";
import { useSectionInView } from "@/lib/observe";

// Four facets that mirror what the work proves — register rows so About rhymes
// with Stack.
const facets = [
  {
    label: "Backend",
    body: "Spring Boot services, REST APIs, JPA/Hibernate, and secure OAuth2/OIDC/PKCE flows.",
  },
  {
    label: "Full stack",
    body: "Symfony and Laravel on PHP with Symfony Messenger and PostgreSQL, TypeScript and React on the front.",
  },
  {
    label: "Correctness",
    body: "Concurrency, atomicity, idempotency, and crash recovery, proven with chaos testing rather than assertion.",
  },
  {
    label: "Data",
    body: "Kafka event flows, Kimball star schemas, ETL, and reconciled BI dashboards.",
  },
];

export default function About() {
  const { ref } = useSectionInView("About");

  return (
    <section id="about" ref={ref} className="w-full scroll-mt-28 mb-20 sm:mb-40">
      <div className="wrap">
        <SectionHeading eyebrow="01 / About">About me</SectionHeading>

        {/* Lead prose, indented to column 4 so it lines up with where the row
            content below begins — that alignment is the section's rhythm. */}
        <div className="grid-12">
          <Reveal className="col-span-12 md:col-span-9 md:col-start-4">
            <p className="max-w-measure text-lead leading-relaxed text-ink-muted">
              I&apos;m a backend-leaning full-stack developer based in Tunisia.
              I graduated in July 2026 with a Licence Appliquée en Informatique
              in Information Systems Development from ISET Zaghouan, after two
              internships at Arabsoft, and I&apos;m now in the first year of the
              ISID master&apos;s in decision-support systems. My work centres on
              distributed systems:{" "}
              <span className="text-ink">Wassal</span>, a real-time dispatch
              engine whose invariants are enforced by database constraints and
              measured under SIGKILL chaos testing;{" "}
              <span className="text-ink">TalentMatcher</span>, a six-service
              Kafka platform with explainable matching; and{" "}
              <span className="text-ink">IDAP</span>, a production data warehouse
              with a Kimball star schema and reconciled dashboards. On the other
              end of the stack:{" "}
              <span className="text-ink">TicketTriage</span>, a Symfony service
              tested against real PostgreSQL. I test against real infrastructure:
              Testcontainers, no mocks.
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
