"use client";

import React, { useEffect, useState } from "react";
import { links } from "@/lib/data";
import Link from "next/link";
import clsx from "clsx";
import { useActiveSectionContext } from "@/context/active-section-context";
import ThemeSwitch from "./theme-switch";

export default function Header() {
  const { activeSection, setActiveSection, setTimeOfLastClick } =
    useActiveSectionContext();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={clsx(
        "fixed inset-x-0 top-0 z-[999] transition-colors duration-2",
        isScrolled ? "chrome-scrolled" : "border-b border-transparent"
      )}
    >
      <div className="wrap">
        <div className="flex h-16 items-center gap-4">
          <Link
            href="#home"
            onClick={() => {
              setActiveSection("Home");
              setTimeOfLastClick(Date.now());
            }}
            className="hidden shrink-0 font-display text-lead tracking-tight text-ink sm:block"
          >
            Achraf Rejouan
          </Link>

          {/* On mobile the nav scrolls horizontally between the edges instead of
              wrapping or hiding behind a menu. */}
          <nav
            aria-label="Primary"
            className="no-scrollbar min-w-0 flex-1 overflow-x-auto"
          >
            <ul className="flex items-center justify-start gap-5 whitespace-nowrap sm:justify-end sm:gap-6">
              {links.map((link) => {
                const active = activeSection === link.name;
                return (
                  <li key={link.hash}>
                    <Link
                      href={link.hash}
                      aria-current={active ? "page" : undefined}
                      onClick={() => {
                        setActiveSection(link.name);
                        setTimeOfLastClick(Date.now());
                      }}
                      className={clsx(
                        "inline-block border-b py-1 text-meta transition-colors duration-1",
                        active
                          ? "border-accent text-ink"
                          : "border-transparent text-ink-muted hover:text-ink"
                      )}
                    >
                      {link.name}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <ThemeSwitch />
        </div>
      </div>
    </header>
  );
}
