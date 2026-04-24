import React from "react";
import { CgWorkAlt } from "react-icons/cg";
import { SiSpringboot, SiApachekafka } from "react-icons/si";
import { LuGraduationCap } from "react-icons/lu";
import fadhakkerImg from "@/public/fadhakker.png";
import chattyImg from "@/public/chatty.png";
import symfonyImg from "@/public/symfonyImg.png";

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
    title: "Student — ISET Djerba & ISET Zaghouan",
    location: "Tunisia",
    description:
        "Studied Computer Science Technologies at ISET Djerba (2022–2024), then transferred to ISET Zaghouan to complete a Licence Appliquée en Informatique specializing in Information Systems Development (expected 2026).",
    icon: React.createElement(LuGraduationCap),
    date: "2022 – 2026",
  },
  {
    title: "MERN Stack Developer Intern",
    location: "M-IT Manouba, Tunisia",
    description:
        "Built full-stack web applications using React, Node.js, Express, and MongoDB. Developed REST APIs, optimized database queries, and delivered end-to-end features in a fast-paced agency environment.",
    icon: React.createElement(CgWorkAlt),
    date: "Jan – Feb 2025",
  },
  {
    title: "Software Developer Intern",
    location: "Arabsoft, Tunis, Tunisia",
    description:
        "Engineered Spring Boot backend services with JWT/RBAC authentication, JPA persistence, and structured REST error handling. Containerized the full service stack with Docker for consistent dev and staging environments.",
    icon: React.createElement(SiSpringboot),
    date: "Jan – Feb 2026",
  },
] as const;

export const projectsData = [
  {
    title: "Chatty — Real-Time Chat Application",
    description:
        "A real-time chat application supporting 100+ concurrent users, built with React, TypeScript, Node.js, Express, and Socket.io.",
    tags: ["React", "TypeScript", "Node.js", "Express", "Socket.io", "Tailwind CSS"],
    imageUrl: chattyImg,
    url: "https://real-time-chat-app-cpsx.onrender.com/",
  },
  {
    title: "fa-dhakker — prayer learning platform",
    description:
        "fa-dhakker/فَذَكِّر is a comprehensive Islamic prayer learning platform that teaches users how to perform prayers.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui"],
    imageUrl: fadhakkerImg,
    url: "https://fa-dhakker.vercel.app/",
  },
  {
    title: "MediTrack — Appointment Management System",
    description:
        "A healthcare appointment system built with Spring Boot and PostgreSQL. Implements RBAC, scheduling conflict prevention.",
    tags: ["Spring Boot", "PostgreSQL", "Angular 17", "Docker"],
    imageUrl: symfonyImg, // replace with MediTrack screenshot when available
    url: "https://github.com/Achraf-Rejouan",
  },
] as const;

export const skillsData = [
  // Backend
  "Java",
  "Spring Boot",
  "Spring Security",
  "Spring Data JPA",
  "Hibernate",
  "REST APIs",
  "Microservices",
  // Distributed Systems
  "Apache Kafka",
  "Event-Driven Architecture",
  "OAuth2",
  "Keycloak",
  "JWT",
  // AI / NLP
  "SBERT",
  "NLP",
  "Explainable AI",
  // Databases
  "Oracle XE",
  "PostgreSQL",
  "MySQL",
  "MongoDB",
  "PL/SQL",
  // DevOps & Tooling
  "Docker",
  "Git",
  "GitHub",
  "Maven",
  "CI/CD",
  "Linux",
  // Frontend
  "Angular",
  "React",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  // Testing
  "JUnit",
  "Mockito",
  "ISTQB",
  // Other
  "Node.js",
  "Express",
  "WebSockets",
  "Symfony",
] as const;