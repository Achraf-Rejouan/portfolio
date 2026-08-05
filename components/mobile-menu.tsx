"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import clsx from "clsx";
import { HiXMark } from "react-icons/hi2";
import { links } from "@/lib/data";
import type { SectionName } from "@/lib/types";

type MobileMenuProps = {
  open: boolean;
  onClose: () => void;
  activeSection: SectionName;
  onNavigate: (name: SectionName) => void;
};

/**
 * Full-screen mobile navigation, shown under the `md` breakpoint. The overlay
 * is a modal dialog: body scroll is locked while it's open, focus is trapped
 * inside it, Escape / the X button / a link tap / a tap on empty space all
 * close it, and focus returns to the hamburger (handled by the caller via
 * onClose). The panel stays mounted through a short exit transition; the
 * global prefers-reduced-motion rule neutralises that transition.
 */
export default function MobileMenu({
  open,
  onClose,
  activeSection,
  onNavigate,
}: MobileMenuProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  // `render` keeps the panel in the DOM through its exit transition; `shown`
  // drives the enter/exit transition one frame after the panel is mounted.
  const [render, setRender] = useState(open);
  const [shown, setShown] = useState(false);

  // Mount immediately on open; keep mounted for the exit transition on close.
  useEffect(() => {
    if (open) {
      setRender(true);
      return;
    }
    setShown(false);
    const t = window.setTimeout(() => setRender(false), 220);
    return () => window.clearTimeout(t);
  }, [open]);

  // Flip `shown` one frame after the panel has mounted so the enter transition
  // actually animates from the hidden state.
  useEffect(() => {
    if (!render || !open) return;
    const id = requestAnimationFrame(() => setShown(true));
    return () => cancelAnimationFrame(id);
  }, [render, open]);

  // Lock body scroll while open; restore the previous value on close.
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  // Once the panel is mounted and open: move focus into it, trap Tab, and close
  // on Escape. Keyed on `render` (not just `open`) so it runs *after* the panel
  // exists — otherwise the listener would be skipped on the frame before mount.
  useEffect(() => {
    if (!render || !open) return;
    const panel = panelRef.current;
    if (!panel) return;

    const getFocusable = () =>
      Array.from(
        panel.querySelectorAll<HTMLElement>("a[href], button:not([disabled])")
      );

    getFocusable()[0]?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== "Tab") return;

      const focusable = getFocusable();
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [render, open, onClose]);

  if (!render) return null;

  return (
    // A tap anywhere that isn't a link/button (i.e. the backdrop) closes.
    <div
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation"
      className="fixed inset-0 z-[1000] md:hidden"
      onClick={onClose}
    >
      <div
        ref={panelRef}
        className={clsx(
          "absolute inset-0 flex flex-col bg-paper transition duration-2 ease-out",
          shown ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0"
        )}
      >
        <div className="wrap">
          <div className="flex h-16 items-center gap-4">
            <span className="mr-auto font-display text-lead tracking-tight text-ink">
              Achraf Rejouan
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close menu"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-rule-strong text-ink transition-colors duration-1 hover:border-accent hover:text-accent"
            >
              <HiXMark className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <nav aria-label="Mobile" className="wrap mt-6 flex-1">
          <ul className="flex flex-col">
            {links.map((link) => {
              const active = activeSection === link.name;
              return (
                <li key={link.hash} className="rule-b">
                  <Link
                    href={link.hash}
                    aria-current={active ? "page" : undefined}
                    onClick={() => onNavigate(link.name)}
                    className={clsx(
                      "flex min-h-[3.25rem] items-center text-2xl transition-colors duration-1",
                      active ? "text-accent" : "text-ink-muted hover:text-ink"
                    )}
                  >
                    {link.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </div>
  );
}
