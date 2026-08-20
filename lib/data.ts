import React from "react";
import { CgWorkAlt } from "react-icons/cg";
import { SiSpringboot } from "react-icons/si";
import { LuGraduationCap } from "react-icons/lu";
import type { StaticImageData } from "next/image";
import fadhakkerImg from "@/public/fadhakker.png";
import chattyImg from "@/public/chatty.png";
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
    title: "Backend Developer — Final-Year Internship (PFE)",
    location: "Arabsoft — Tunis, Tunisia",
    description:
      "Built secure Spring Boot services with Spring Security and JPA/Hibernate — REST APIs behind JWT and role-based access control, structured exception handling, and Docker-containerised deployment following clean architecture. TalentMatcher was built during this internship.",
    icon: React.createElement(SiSpringboot),
    date: "Feb – May 2026",
  },
  {
    title: "Licence Appliquée en Informatique — ISET Zaghouan",
    location: "ISET Zaghouan, Tunisia",
    description:
      "Diplôme National (Bac+3) in Information Systems Development. Graduated with Excellent distinction.",
    icon: React.createElement(LuGraduationCap),
    date: "2024 – 2026",
  },
  {
    title: "Full-Stack Developer — Internship",
    location: "Arabsoft — Tunis, Tunisia",
    description:
      "Built MediTrack, a medical appointment management application with Spring Boot, PostgreSQL, JPA/Hibernate, and Angular — REST APIs, RBAC, and scheduling-conflict prevention via optimistic locking.",
    icon: React.createElement(CgWorkAlt),
    date: "Jan – Feb 2025",
  },
  {
    title: "Computer Science Technologies — ISET Djerba",
    location: "ISET Djerba, Tunisia",
    description:
      "Studied Computer Science Technologies before transferring to ISET Zaghouan to complete the Licence.",
    icon: React.createElement(LuGraduationCap),
    date: "2022 – 2024",
  },
] as const;

export type ProjectData = {
  title: string;
  description: string;
  tags: readonly string[];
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
    url: "https://github.com/Achraf-Rejouan/wassal",
    githubUrl: "https://github.com/Achraf-Rejouan/wassal",
    featured: true,
  },
  {
    title: "TalentMatcher — AI-Powered Recruitment Platform",
    description:
      "Final-year graduation project: six services (five Spring Boot plus a Python FastAPI matcher) over Kafka, with Oracle XE, Keycloak OAuth2/OIDC/PKCE, and an Angular 17 analytics frontend. SBERT hybrid scoring returns an explainable breakdown rather than an opaque number. Built in a team, to a deadline, with a defence.",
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
    url: "https://idap-web.vercel.app/",
    githubUrl:
      "https://github.com/Achraf-Rejouan/ISET-Decisional-Analytics-Platform-IDAP",
    status: "Live",
  },
  {
    title: "MediTrack — Healthcare Appointment Platform",
    description:
      "A medical appointment backend built during the Arabsoft internship: Spring Boot, PostgreSQL, and JPA/Hibernate with REST APIs, RBAC, and scheduling-conflict prevention via optimistic locking.",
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
  {
    title: "Chatty — Real-Time Chat Application",
    description:
      "A real-time messaging platform supporting 100+ concurrent users, built with MongoDB, Express.js, React, Node.js, Socket.io, and JWT authentication.",
    tags: ["React", "Node.js", "Express", "MongoDB", "Socket.io", "JWT"],
    imageUrl: chattyImg,
    url: "https://real-time-chat-app-cpsx.onrender.com/",
  },
] satisfies readonly ProjectData[];

export const skillsData = [
  {
    title: "Languages",
    skills: ["Java", "TypeScript", "Python", "SQL", "PL/SQL", "JavaScript"],
  },
  {
    title: "Backend",
    skills: [
      "Spring Boot",
      "Spring Security",
      "Spring Data JPA",
      "Hibernate",
      "REST APIs",
      "Microservices",
      "Event-Driven",
    ],
  },
  {
    title: "Messaging & Caching",
    skills: [
      "Apache Kafka",
      "Redis",
      "Transactional Outbox",
      "Saga Orchestration",
    ],
  },
  {
    title: "Databases",
    skills: ["PostgreSQL", "Oracle XE", "PostGIS", "MongoDB", "MySQL"],
  },
  {
    title: "Data Engineering",
    skills: [
      "Data Warehousing",
      "Kimball Star Schema",
      "SCD Type 2",
      "ETL",
      "Reconciliation",
    ],
  },
  {
    title: "Security",
    skills: ["Keycloak", "OAuth2 / OIDC / PKCE", "JWT", "RBAC"],
  },
  {
    title: "Testing",
    skills: [
      "Testcontainers",
      "JUnit",
      "ArchUnit",
      "Integration & Concurrency Testing",
      "ISTQB",
    ],
  },
  {
    title: "Frontend & Node",
    skills: ["Angular", "React", "Next.js", "NestJS", "Node.js", "Express"],
  },
  {
    title: "Platform & Ops",
    skills: [
      "Docker",
      "Linux",
      "Git",
      "GitHub Actions",
      "Prometheus",
      "Grafana",
    ],
  },
] as const;
