"use client";

import React from "react";
import SectionHeading from "./section-heading";
import { motion } from "framer-motion";
import { useSectionInView } from "@/lib/hooks";

export default function About() {
  const { ref } = useSectionInView("About");

  return (
    <motion.section
      ref={ref}
      className="mb-28 max-w-[45rem] scroll-mt-28 text-center leading-8 sm:mb-40"
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.175 }}
      id="about"
    >
      <SectionHeading>About me</SectionHeading>
      <p className="text-lg text-neutral-800 dark:text-neutral-200">
        I'm a final-year Information Systems Development student at ISET Zaghouan
        focused on backend engineering, distributed systems, and AI-integrated
        platforms. I build secure, event-driven applications with Spring Boot,
        Kafka, Keycloak, Oracle, and Angular, including TalentMatcher, an
        SBERT-powered recruitment platform with explainable hybrid scoring.
      </p>

      <ul className="mx-auto mt-6 max-w-[38rem] list-disc space-y-2 pl-5 text-left text-lg text-neutral-800 dark:text-neutral-200">
        <li>
          <span className="font-semibold text-neutral-900 dark:text-white">
            Backend:
          </span>{" "}
          Spring Boot microservices, REST APIs, JPA, and secure OAuth2/PKCE flows.
        </li>
        <li>
          <span className="font-semibold text-neutral-900 dark:text-white">
            Systems:
          </span>{" "}
          Kafka event flows, Oracle XE schemas, Docker, and service integration.
        </li>
        <li>
          <span className="font-semibold text-neutral-900 dark:text-white">
            AI:
          </span>{" "}
          SBERT matching, hybrid ranking, explainability, and candidate analytics.
        </li>
      </ul>
    </motion.section>
  );
}
