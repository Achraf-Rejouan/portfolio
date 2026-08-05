"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { links } from "@/lib/data";
import Link from "next/link";
import clsx from "clsx";
import { HiBars3 } from "react-icons/hi2";
import { useActiveSectionContext } from "@/context/active-section-context";
import type { SectionName } from "@/lib/types";
import ThemeSwitch from "./theme-switch";
import MobileMenu from "./mobile-menu";

export default function Header() {
  const { activeSection, setActiveSection, setTimeOfLastClick } =
    useActiveSectionContext();
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const hamburgerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // If the viewport grows to the desktop breakpoint, close the mobile menu so
  // it can never get stuck open behind the desktop nav.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const onChange = () => {
      if (mq.matches) setMenuOpen(false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
    hamburgerRef.current?.focus();
  }, []);

  const handleNavClick = useCallback(
    (name: SectionName) => {
      setActiveSection(name);
      setTimeOfLastClick(Date.now());
    },
    [setActiveSection, setTimeOfLastClick]
  );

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
            onClick={() => handleNavClick("Home")}
            className="mr-auto shrink-0 font-display text-lead tracking-tight text-ink"
          >
            Achraf Rejouan
          </Link>

          {/* Desktop nav — hidden under md, where the hamburger takes over. */}
          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center gap-6 whitespace-nowrap">
              {links.map((link) => {
                const active = activeSection === link.name;
                return (
                  <li key={link.hash}>
                    <Link
                      href={link.hash}
                      aria-current={active ? "page" : undefined}
                      onClick={() => handleNavClick(link.name)}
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

          <button
            ref={hamburgerRef}
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-rule-strong text-ink transition-colors duration-1 hover:border-accent hover:text-accent md:hidden"
          >
            <HiBars3 className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <MobileMenu
        open={menuOpen}
        onClose={closeMenu}
        activeSection={activeSection}
        onNavigate={handleNavClick}
      />
    </header>
  );
}
