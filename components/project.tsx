"use client";

import React from "react";
import type { ProjectData } from "@/lib/data";
import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";
import { FaGithub } from "react-icons/fa";
import { BsArrowUpRight } from "react-icons/bs";
import Reveal from "./reveal";

type ProjectProps = ProjectData & { index: number };

export default function Project({
  title,
  description,
  tags,
  imageUrl,
  url,
  githubUrl,
  status,
  featured,
  index,
}: ProjectProps) {
  // Alternate which side the image plate sits on. Explicit column starts do the
  // positioning, so DOM order stays image-then-text for every block (predictable
  // for screen readers) regardless of the visual side.
  const imageLeft = index % 2 === 0;
  const isRepo = githubUrl === url;
  const primaryLabel = isRepo ? "View repository" : "Visit site";
  const number = String(index + 1).padStart(2, "0");

  return (
    <Reveal as="article">
      <div className="grid-12 items-center gap-y-6">
        {/* Image plate — fixed 16:10 well on the sunk surface, image contained
            (never cropped) so the four different source ratios read as one
            consistent specimen. */}
        <div
          className={clsx(
            "col-span-12 md:row-start-1 md:col-span-7",
            imageLeft ? "md:col-start-1" : "md:col-start-6"
          )}
        >
          <Link
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${title} — ${primaryLabel.toLowerCase()}`}
            className="group block"
          >
            <div className="relative aspect-[16/10] overflow-hidden rounded-sm bg-paper-sunk">
              {imageUrl ? (
                <div className="absolute inset-3 sm:inset-4">
                  <Image
                    src={imageUrl}
                    alt={`${title} preview`}
                    fill
                    quality={90}
                    sizes="(min-width: 768px) 58vw, 100vw"
                    className="object-contain object-center transition-transform duration-3 ease-out group-hover:scale-[1.02]"
                  />
                </div>
              ) : (
                // No screenshot: render the stack as a mono "spec sheet" so the
                // plate reads as an intentional specimen rather than an empty well.
                <div className="absolute inset-0 flex flex-col justify-between p-6 sm:p-8">
                  <span className="eyebrow">
                    {isRepo ? "Repository" : "Live"}
                  </span>
                  <ul className="flex flex-wrap gap-x-4 gap-y-1">
                    {tags.map((tag) => (
                      <li key={tag} className="eyebrow text-ink-muted">
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </Link>
        </div>

        {/* Text column */}
        <div
          className={clsx(
            "col-span-12 md:row-start-1 md:col-span-5",
            imageLeft ? "md:col-start-8" : "md:col-start-1"
          )}
        >
          <p className="eyebrow">
            {number}
            {featured ? " / Featured" : ""}
            {status ? ` / ${status}` : ""}
          </p>

          <h3 className="mt-4 text-title-sm text-ink">
            <Link
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline"
            >
              {title}
            </Link>
          </h3>

          <p className="mt-3 max-w-measure text-body leading-relaxed text-ink-muted">
            {description}
          </p>

          <ul className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1">
            {tags.map((tag) => (
              <li key={tag} className="eyebrow">
                {tag}
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline inline-flex items-center gap-1.5 text-body text-ink"
            >
              {primaryLabel}
              <BsArrowUpRight className="text-[0.8em]" aria-hidden="true" />
            </Link>

            {githubUrl && !isRepo ? (
              <Link
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline inline-flex items-center gap-1.5 text-body text-ink-muted"
              >
                <FaGithub aria-hidden="true" />
                Source
              </Link>
            ) : null}
          </div>
        </div>
      </div>
    </Reveal>
  );
}
