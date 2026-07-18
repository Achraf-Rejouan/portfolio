import React from "react";
import { CgWorkAlt } from "react-icons/cg";
import { SiSpringboot, SiApachekafka } from "react-icons/si";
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
    title: "Licence Appliquée en Informatique — ISET Zaghouan",
    location: "Tunisia",
    description:
        "Graduated with Excellent distinction. Specialized in Information Systems Development (2024–2026).",
    icon: React.createElement(LuGraduationCap),
    date: "2024 – 2026",
  },
  {
    title: "Bachelor's Degree — Computer Science Technologies — ISET Djerba",
    location: "Tunisia",
    description:
        "Studied Computer Science Technologies at ISET Djerba (2022–2024).",
    icon: React.createElement(LuGraduationCap),
    date: "2022 – 2024",
  },
  {
    title: "Software Developer Intern",
    location: "Arabsoft, Tunis, Tunisia",
    description:
        "Developed secure backend services using Spring Boot, Spring Security, JPA/Hibernate, and REST APIs with JWT authentication and role-based access control. Designed database persistence layers and implemented structured exception handling following clean architecture practices. Containerized application services using Docker, improving development environment consistency and deployment reliability.",
    icon: React.createElement(SiSpringboot),
    date: "Jan – Feb 2026",
  },
  {
    title: "Full-Stack Developer Intern",
    location: "M-IT Manouba, Tunisia",
    description:
        "Developed full-stack web features using React, Node.js, Express.js, MongoDB, and REST API architecture. Improved application structure through reusable frontend components, database query optimization, and clean JavaScript development practices.",
    icon: React.createElement(CgWorkAlt),
    date: "Jan – Feb 2025",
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
    title: "TalentMatcher — AI-Powered Recruitment Platform",
    description:
        "Final graduation project. Microservices architecture with 6 Spring Boot services, Kafka event-driven communication, Oracle XE 21c, Keycloak OAuth2/PKCE, Angular 17, and SBERT-based semantic matching with explainable AI.",
    tags: [
      "Spring Boot",
      "FastAPI",
      "Kafka",
      "Oracle XE",
      "Keycloak",
      "Angular 17",
      "SBERT",
      "Docker",
    ],
    url: "https://github.com/Achraf-Rejouan/Talent_Matcher",
    githubUrl: "https://github.com/Achraf-Rejouan/Talent_Matcher",
    imageUrl: talentMatcherImg,
    featured: true,
  },
  {
    title: "Chatty — Real-Time Chat Application",
    description:
        "A real-time messaging platform supporting 100+ concurrent users, built with MongoDB, Express.js, React, Node.js, Socket.io, and JWT authentication.",
    tags: ["React", "Node.js", "Express", "MongoDB", "Socket.io", "JWT"],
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
    title: "MediTrack — Healthcare Appointment Platform",
    description:
        "A healthcare appointment management backend built with Spring Boot, PostgreSQL, and JPA/Hibernate, implementing REST APIs, RBAC, and scheduling conflict prevention.",
    tags: ["Spring Boot", "PostgreSQL", "JPA", "Hibernate", "Docker"],
    imageUrl: MeditrackImg,
    url: "https://github.com/Achraf-Rejouan/MediTrack",
    githubUrl: "https://github.com/Achraf-Rejouan/MediTrack",
  },
] satisfies readonly ProjectData[];

export const skillsData = [
  {
    title: "Languages",
    skills: ["Java", "JavaScript", "TypeScript", "PHP"],
  },
  {
    title: "Backend",
    skills: [
      "Spring Boot",
      "Spring Security",
      "Node.js",
      "Express.js",
      "Symfony",
      "REST APIs",
    ],
  },
  {
    title: "Frontend",
    skills: ["Angular", "React", "Next.js", "TypeScript", "HTML5", "CSS3", "Bootstrap", "Tailwind CSS"],
  },
  {
    title: "Databases",
    skills: ["Oracle XE", "PostgreSQL", "MySQL", "MongoDB", "JPA", "Hibernate"],
  },
  {
    title: "Security",
    skills: ["OAuth2", "Keycloak", "JWT", "RBAC"],
  },
  {
    title: "Architecture",
    skills: ["Microservices", "Event-Driven", "Distributed Systems", "Clean Architecture"],
  },
  {
    title: "Messaging",
    skills: ["Apache Kafka", "Event Streaming"],
  },
  {
    title: "DevOps",
    skills: ["Docker", "Git", "GitHub", "CI/CD", "Linux"],
  },
] as const;
