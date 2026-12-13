import React from "react";
import { CgWorkAlt } from "react-icons/cg";
import { SiSpringboot } from "react-icons/si";
import { LuBriefcase, LuGraduationCap } from "react-icons/lu";
import type { StaticImageData } from "next/image";
import fadhakkerImg from "@/public/fadhakker.png";
import MeditrackImg from "@/public/MeditrackImg.png";
import talentMatcherImg from "@/public/talentMatcherImg.png";

export const links = [
  {
    name: "Home",
    hash: "#home",
  },
  {
    name: "About",
    hash: "#about",
  },
  {
    name: "Projects",
    hash: "#projects",
  },
  {
    name: "Skills",
    hash: "#skills",
  },
  {
    name: "Experience",
    hash: "#experience",
  },
  {
    name: "Contact",
    hash: "#contact",
  },
] as const;

export const experiencesData = [
  {
    title: "Mastère Professionnel ISID — Decision-Support Information Systems",
    location: "ISET Zaghouan, Tunisia",
    description:
      "In progress (2026 – 2028). Ingénierie des Systèmes d'Informations Décisionnels: advanced databases (Oracle, PL/SQL), Spring Boot services, statistics, and Agile/Scrum.",
    icon: React.createElement(LuGraduationCap),
    date: "2026 – 2028",
  },
  {
    title: "Contributor — E‑Commerce Platform",
    location: "Production client project, remote",
    description:
      "Feature work against a live Laravel/Bagisto platform on PostgreSQL: shipping to an existing, running codebase rather than a greenfield build.",
    icon: React.createElement(LuBriefcase),
    date: "2026 – Present",
  },
  {
    title: "Backend Developer — Final-Year Internship (PFE)",
    location: "Arabsoft — Tunis, Tunisia",
    description:
      "Built secure Spring Boot services with Spring Security and JPA/Hibernate: REST APIs behind JWT and role-based access control, structured exception handling, and Docker-containerised deployment following clean architecture. TalentMatcher was built during this internship, across four Scrum sprints.",
    icon: React.createElement(SiSpringboot),
    date: "Feb – May 2026",
  },
  {
    title: "Licence Appliquée en Informatique — ISET Zaghouan",
    location: "ISET Zaghouan, Tunisia",
    description:
      "Diplôme National (Bac+3) in Information Systems Development, obtained July 2026. Graduated with Excellent distinction.",
    icon: React.createElement(LuGraduationCap),
    date: "2024 – 2026",
  },
  {
    title: "Full-Stack Developer — Internship",
    location: "Arabsoft — Tunis, Tunisia",
    description:
      "Built MediTrack, a medical appointment management application with Spring Boot, PostgreSQL, JPA/Hibernate, and Angular: REST APIs, RBAC, and scheduling-conflict prevention via optimistic locking.",
    icon: React.createElement(CgWorkAlt),
    date: "Jan – Feb 2025",
  },
  {
    title: "Computer Science Technologies — ISET Djerba",
    location: "ISET Djerba, Tunisia",
    description:
      "Attended before transferring to ISET Zaghouan to complete the Licence. No degree was awarded here; the Licence comes from ISET Zaghouan.",
    icon: React.createElement(LuGraduationCap),
    date: "2022 – 2024",
  },
] as const;

/**
 * Certifications and languages sit at the foot of Background as ordinary
 * register rows, so they inherit that section's rhythm instead of becoming
 * their own nav item.
 */
export const credentialsData = [
  {
    meta: "Certifications",
    items: [
      "ISTQB syllabus Software Testing (GOMYCODE)",
      "Software Engineer & REST API, Intermediate (HackerRank)",
      "Data Science Essentials with Python, Linux Unhatched (Cisco)",
      "Enhancing Applications with Embeddable AI (IBM)",
      "Model Context Protocol, Claude Code in Action, Claude with Google Vertex AI (Anthropic)",
    ],
  },
  {
    meta: "Languages",
    items: ["Arabic — Native", "English — B2", "French — A2–B1"],
  },
] as const;

export type ProjectData = {
  title: string;
  description: string;
  tags: readonly string[];
  /**
   * Two scannable measured facts, rendered in the plate only when the project
   * has no screenshot. Keeps the well from repeating the tag list, and puts the
   * numbers where the eye lands first.
   */
  spec?: readonly { label: string; value: string }[];
  imageUrl?: StaticImageData;
  url: string;
  githubUrl?: string;
  status?: string;
  featured?: boolean;
};

export const projectsData = [
  {
    title: "Wassal — Real-Time Courier Dispatch Engine",
    description:
      "A dispatch engine built to probe backend correctness under concurrency and failure. Atomic claims are enforced by Postgres partial unique indexes, a transactional outbox, and orchestrated sagas for crash-mid-flight recovery. Measured: 5,000 concurrent accepts with zero double assignments, and ~6.1 s recovery across five SIGKILL chaos runs with 0 orders lost.",
    tags: [
      "Java 21",
      "Spring Boot 3",
      "Kafka",
      "Redis",
      "PostgreSQL",
      "PostGIS",
      "Testcontainers",
    ],
    spec: [
      { label: "Concurrency", value: "5,000 accepts · 0 double assignments" },
      { label: "Crash recovery", value: "~6.1 s · 0 orders lost" },
    ],
    url: "https://github.com/Achraf-Rejouan/wassal",
    githubUrl: "https://github.com/Achraf-Rejouan/wassal",
    featured: true,
  },
  {
    title: "TalentMatcher — AI‑Powered Recruitment Platform",
    description:
      "Graduation project, defended June 2026: 18/20, Excellent. Six services (five Spring Boot plus a Python FastAPI matcher) over Kafka, with Oracle XE schema-per-service, Keycloak OAuth2/OIDC/PKCE, and an Angular 17 analytics frontend. SBERT hybrid scoring returns an explainable breakdown rather than an opaque number. I owned backend and infrastructure, in a team, to a deadline.",
    tags: [
      "Spring Boot",
      "Kafka",
      "Oracle XE",
      "Keycloak",
      "Angular 17",
      "FastAPI",
      "SBERT",
      "Docker",
    ],
    url: "https://github.com/Achraf-Rejouan/Talent_Matcher",
    githubUrl: "https://github.com/Achraf-Rejouan/Talent_Matcher",
    imageUrl: talentMatcherImg,
    featured: true,
  },
  {
    title: "IDAP — Decisional Analytics Platform",
    description:
      "A production data-warehouse platform: append-only event log → checkpointed batch ETL → Kimball star schema with SCD Type 2 → drill-down BI dashboards. Rebuilds 285,000 events deterministically in 46 s, cuts query latency from 788 ms to 7 ms, and reconciles at zero variance on every run.",
    tags: ["NestJS", "Next.js", "PostgreSQL", "Neon", "ETL", "Kimball"],
    spec: [
      { label: "Rebuild", value: "285,000 events · 46 s" },
      { label: "Running cost", value: "Vercel + Neon · $0 / month" },
    ],
    url: "https://idap-web.vercel.app/",
    githubUrl:
      "https://github.com/Achraf-Rejouan/ISET-Decisional-Analytics-Platform-IDAP",
    status: "Live",
  },
  {
    title: "TicketTriage — LLM Support‑Ticket Classification API",
    description:
      "Asynchronous classification through Symfony Messenger with an OpenAI-compatible LLM client: output validation, one re-prompt, retries with backoff, and a rules-based fallback when the model isn't reachable. Ticket creation is idempotent through a database unique constraint: 50 parallel requests with one key produced one ticket. 77 tests against real PostgreSQL and the real message transport, including a worker killed mid-processing; 63% category accuracy on 120 synthetic tickets against a 45% rules baseline.",
    tags: [
      "PHP 8.3",
      "Symfony 7.4",
      "PostgreSQL",
      "Symfony Messenger",
      "Docker",
      "GitHub Actions",
    ],
    url: "https://github.com/Achraf-Rejouan/ticket-triage-symfony",
    githubUrl: "https://github.com/Achraf-Rejouan/ticket-triage-symfony",
    spec: [
      { label: "Idempotency", value: "50 parallel · 1 ticket" },
      { label: "Test suite", value: "77 tests · real PostgreSQL" },
    ],
    featured: true,
  },
  {
    title: "MediTrack — Healthcare Appointment Platform",
    description:
      "Medical appointment platform from the Arabsoft internship: REST APIs, RBAC, and scheduling-conflict prevention via optimistic locking.",
    tags: ["Spring Boot", "PostgreSQL", "JPA", "Hibernate", "Angular"],
    url: "https://github.com/Achraf-Rejouan/MediTrack",
    githubUrl: "https://github.com/Achraf-Rejouan/MediTrack",
    imageUrl: MeditrackImg,
  },
  {
    title: "fa-dhakker — Prayer Learning Platform",
    description:
      "fa-dhakker / فَذَكِّر is a step-by-step Islamic prayer learning platform that teaches users how to perform each prayer.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui"],
    imageUrl: fadhakkerImg,
    url: "https://fa-dhakker.vercel.app/",
  },
] satisfies readonly ProjectData[];

/**
 * Grouped by depth rather than alphabetically: the hierarchy is the point.
 * Nothing appears in two rows — Docker, Linux and Git live in Core only.
 */
export const skillsData = [
  {
    title: "Core",
    skills: [
      "Java 21",
      "Spring Boot 3",
      "Spring Security",
      "Spring Data JPA / Hibernate",
      "PostgreSQL",
      "Oracle DB",
      "SQL / PL/SQL",
      "REST API design",
      "Microservices",
      "Event-driven architecture",
      "Docker / Compose",
      "Git",
      "Linux",
    ],
  },
  {
    title: "Strong project experience",
    skills: [
      "Apache Kafka",
      "Redis",
      "Transactional outbox",
      "Saga orchestration",
      "Keycloak",
      "OAuth2 / OIDC / PKCE",
      "JWT",
      "RBAC",
      "Symfony",
      "Laravel",
      "PHP",
      "Symfony Messenger",
      "NestJS",
      "Node.js / Express",
      "Testcontainers",
      "JUnit",
      "PHPUnit",
      "ArchUnit",
      "Integration & concurrency testing",
    ],
  },
  {
    title: "Data systems",
    skills: [
      "Data warehousing",
      "Kimball star schema",
      "SCD Type 2",
      "ETL",
      "Data marts",
      "Reconciliation",
      "PostGIS",
      "MongoDB",
      "MySQL",
    ],
  },
  {
    title: "Frontend",
    skills: [
      "TypeScript",
      "JavaScript",
      "React",
      "Next.js",
      "Angular",
      "Tailwind CSS",
      "HTML5",
      "CSS3",
    ],
  },
  {
    title: "Platform & process",
    skills: [
      "GitHub Actions / CI/CD",
      "Prometheus",
      "Grafana",
      "Scrum",
      "Jira",
      "Confluence",
      "Claude Code",
      "opencode",
      "Codex",
    ],
  },
] as const;
