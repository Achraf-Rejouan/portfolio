/** @type {import('tailwindcss').Config} */

// Every key below resolves to a CSS variable defined in app/globals.css, so the
// tokens have exactly one home and both themes are driven from the same set.
// Consequence worth knowing: these colors are plain var() references, so the
// slash-opacity modifiers (bg-paper/50) do not apply to them. Where a
// translucent value is needed, it is baked into its own token (--rule).

module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        paper: {
          DEFAULT: "var(--paper)",
          sunk: "var(--paper-sunk)",
        },
        ink: {
          DEFAULT: "var(--ink)",
          muted: "var(--ink-muted)",
          faint: "var(--ink-faint)",
        },
        rule: {
          DEFAULT: "var(--rule)",
          strong: "var(--rule-strong)",
        },
        accent: {
          DEFAULT: "var(--accent)",
          contrast: "var(--accent-contrast)",
        },
      },

      fontFamily: {
        display: ["var(--font-display)", "ui-sans-serif", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },

      // Named by role rather than by step number: the size a thing gets should
      // follow from what it is, not from what looks about right.
      fontSize: {
        meta: ["var(--step-meta)", { lineHeight: "1.4", letterSpacing: "0.02em" }],
        body: ["var(--step-body)", { lineHeight: "1.6" }],
        lead: ["var(--step-lead)", { lineHeight: "1.5" }],
        "title-sm": ["var(--step-title-sm)", { lineHeight: "1.25", letterSpacing: "-0.015em" }],
        title: ["var(--step-title)", { lineHeight: "1.15", letterSpacing: "-0.02em" }],
        "title-lg": ["var(--step-title-lg)", { lineHeight: "1.1", letterSpacing: "-0.025em" }],
        heading: ["var(--size-heading)", { lineHeight: "1.02", letterSpacing: "-0.025em" }],
        display: ["var(--size-display)", { lineHeight: "0.92", letterSpacing: "-0.035em" }],
      },

      spacing: {
        section: "var(--space-section)",
        gutter: "var(--gutter)",
        col: "var(--col-gap)",
      },

      // Tailwind's default minHeight scale is only 0/full/screen/min/max/fit —
      // no numeric spacing values — so `min-h-11` would silently compile to
      // nothing. Extend it with the spacing scale so numeric min-heights do
      // what the class says (44px+ tap targets rely on it).
      minHeight: ({ theme }) => ({ ...theme("spacing") }),

      maxWidth: {
        measure: "var(--measure)",
        page: "var(--page-max)",
      },

      borderRadius: {
        none: "var(--r-0)",
        DEFAULT: "var(--r-1)",
        sm: "var(--r-1)",
        md: "var(--r-2)",
      },

      // Bare `border` becomes a hairline in the correct theme colour.
      borderColor: {
        DEFAULT: "var(--rule)",
      },

      transitionTimingFunction: {
        DEFAULT: "var(--ease)",
        ease: "var(--ease)",
        "ease-out": "var(--ease-out)",
      },

      transitionDuration: {
        DEFAULT: "var(--dur-2)",
        1: "var(--dur-1)",
        2: "var(--dur-2)",
        3: "var(--dur-3)",
      },
    },
  },
  plugins: [],
};
