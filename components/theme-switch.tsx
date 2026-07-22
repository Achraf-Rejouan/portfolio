"use client";

import { useTheme } from "@/context/theme-context";
import React from "react";
import { BsMoon, BsSun } from "react-icons/bs";

export default function ThemeSwitch() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      aria-pressed={isDark}
      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-rule-strong bg-paper text-ink transition-colors duration-1 hover:border-accent hover:text-accent"
    >
      {isDark ? <BsMoon aria-hidden="true" /> : <BsSun aria-hidden="true" />}
    </button>
  );
}
