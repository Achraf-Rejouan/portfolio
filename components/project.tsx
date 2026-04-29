"use client";

import { useRef } from "react";
import type { ProjectData } from "@/lib/data";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { FaGithub } from "react-icons/fa";

type ProjectProps = ProjectData;

export default function Project({
  title,
  description,
  tags,
  imageUrl,
  url,
  githubUrl,
  status,
  featured,
}: ProjectProps) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["0 1", "1.2 1"],
  });
  const scaleProgress = useTransform(scrollYProgress, [0, 1], [0.92, 1]);
  const opacityProgress = useTransform(scrollYProgress, [0, 1], [0.6, 1]);

  return (
    <motion.article
      ref={ref}
      style={{
        scale: scaleProgress,
        opacity: opacityProgress,
      }}
      className="group flex h-full flex-col overflow-hidden rounded-lg border border-black/5 bg-gray-100 transition hover:bg-gray-200 dark:bg-white/10 dark:text-white dark:hover:bg-white/20"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-gray-200 dark:bg-white/5">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={`${title} preview`}
            fill
            quality={95}
            sizes="(min-width: 768px) 32rem, 100vw"
            className="object-cover transition duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full flex-col justify-between bg-gray-950 p-5 text-white">
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-teal-200">
              <span>TalentMatcher</span>
              <span>AI Scoring</span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-sm">
              {["Gateway", "Kafka", "NLP", "Oracle"].map((item) => (
                <div
                  className="rounded-md border border-white/10 bg-white/10 px-3 py-2"
                  key={item}
                >
                  {item}
                </div>
              ))}
            </div>
            <div className="h-2 rounded-full bg-white/10">
              <div className="h-2 w-4/5 rounded-full bg-teal-300"></div>
            </div>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="mb-3 flex flex-wrap gap-2">
          {featured && (
            <span className="rounded-full border border-gray-900/10 bg-white px-3 py-1 text-xs font-semibold text-gray-800 dark:border-white/10 dark:bg-white/10 dark:text-white/80">
              Featured
            </span>
          )}
          {status && (
            <span className="rounded-full border border-amber-300 bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800 dark:border-amber-400/30 dark:bg-amber-400/10 dark:text-amber-100">
              {status}
            </span>
          )}
          {githubUrl && (
            <Link
              className="inline-flex items-center gap-1 rounded-full border border-gray-900/10 bg-white px-3 py-1 text-xs font-semibold text-gray-800 transition hover:border-gray-900/30 hover:text-gray-950 dark:border-white/10 dark:bg-white/10 dark:text-white/80 dark:hover:border-white/30 dark:hover:text-white"
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaGithub />
              GitHub
            </Link>
          )}
        </div>

        <h3 className="text-2xl font-semibold">{title}</h3>
        <p className="mt-2 leading-relaxed text-gray-700 dark:text-white/70">
          {description}
        </p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <li
              className="rounded-full bg-black/[0.7] px-3 py-1 text-[0.7rem] uppercase tracking-wider text-white dark:text-white/80"
              key={tag}
            >
              {tag}
            </li>
          ))}
        </ul>

        <Link
          className="mt-5 inline-flex w-fit items-center rounded-full border border-gray-900/20 px-4 py-2 text-sm font-semibold text-gray-900 transition hover:border-gray-900 hover:bg-gray-900 hover:text-white dark:border-white/20 dark:text-white dark:hover:border-white dark:hover:bg-white dark:hover:text-gray-900"
          href={url}
          target="_blank"
          rel="noopener noreferrer"
        >
          {githubUrl === url ? "View GitHub" : "View project"}
        </Link>
      </div>
    </motion.article>
  );
}
