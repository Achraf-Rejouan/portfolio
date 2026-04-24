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
          className="mb-28 max-w-[45rem] text-center leading-8 sm:mb-40 scroll-mt-28"
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.175 }}
          id="about"
      >
        <SectionHeading>About me</SectionHeading>
        <p className="mb-3 text-lg text-neutral-800 dark:text-neutral-200">
          I'm a final-year student pursuing a{" "}
          <span className="font-bold text-neutral-900 dark:text-white">
          Licence Appliquée en Informatique
        </span>{" "}
          at ISET Zaghouan, specializing in Information Systems Development.
          My core focus is{" "}
          <span className="font-bold text-neutral-900 dark:text-white">
          backend engineering
        </span>{" "}
          — specifically{" "}
          <span className="font-semibold text-neutral-900 dark:text-white">
          microservices architecture
        </span>
          ,{" "}
          <span className="font-semibold text-neutral-900 dark:text-white">
          distributed systems
        </span>
          , and{" "}
          <span className="font-semibold text-neutral-900 dark:text-white">
          AI-integrated platforms
        </span>
          .
        </p>

        <p className="mb-3 text-lg text-neutral-800 dark:text-neutral-200">
          I build production-grade systems using{" "}
          <span className="font-bold text-neutral-900 dark:text-white">
          Spring Boot
        </span>
          ,{" "}
          <span className="font-semibold text-neutral-900 dark:text-white">
          Apache Kafka
        </span>
          , and{" "}
          <span className="font-semibold text-neutral-900 dark:text-white">
          Keycloak
        </span>
          , with a strong emphasis on clean architecture, secure API design, and
          event-driven communication. My final-year project,{" "}
          <span className="font-bold text-neutral-900 dark:text-white">
          TalentMatcher
        </span>
          , is an AI-powered recruitment platform featuring an{" "}
          <span className="font-semibold text-neutral-900 dark:text-white">
          NLP matching engine (SBERT)
        </span>{" "}
          and explainable AI — built across 6 microservices with Oracle XE,
          Kafka, and an Angular 17 frontend.
        </p>

        <p className="text-lg text-neutral-800 dark:text-neutral-200">
        <span className="italic text-neutral-900 dark:text-white">
          When I'm not coding
        </span>
          , I enjoy exploring new subjects and expanding my knowledge beyond tech.{" "}
          <span className="font-bold text-neutral-900 dark:text-white">
          I'm driven by curiosity, always looking to build things that are both
          technically sound and genuinely useful.
        </span>
        </p>
      </motion.section>
  );
}