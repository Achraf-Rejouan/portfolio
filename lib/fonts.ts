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
export const sans = Instrument_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

// Utility: eyebrows, dates, tags, form labels. Mono is the vernacular of the
// work itself, so it earns its place rather than decorating.
export const mono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-mono",
});

export const fontVariables = `${display.variable} ${sans.variable} ${mono.variable}`;
