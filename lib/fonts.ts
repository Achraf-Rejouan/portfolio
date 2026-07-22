import {
  Familjen_Grotesk,
  Instrument_Sans,
  JetBrains_Mono,
} from "next/font/google";

// Display: a tight grotesque with real character at large sizes. Carries the
// editorial hierarchy — headings do the heavy lifting.
export const display = Familjen_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-display",
});

// Body: clean and highly legible at prose sizes.
// Instrument Sans postdates this Next version's font-metrics DB, so its
// automatic size-adjusted fallback can't be generated (Next logs an error and
// skips it). We opt out explicitly and pin a close system stack instead — same
// result, no error spam, and no worse for CLS since the auto-adjust wasn't
// happening anyway. Body text is `swap`, so it paints immediately in fallback.
export const sans = Instrument_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
  adjustFontFallback: false,
  fallback: ["system-ui", "Segoe UI", "Roboto", "Helvetica", "Arial", "sans-serif"],
});

// Utility: eyebrows, dates, tags, form labels. Mono is the vernacular of the
// work itself, so it earns its place rather than decorating.
export const mono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-mono",
});

export const fontVariables = `${display.variable} ${sans.variable} ${mono.variable}`;
