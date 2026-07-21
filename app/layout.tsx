import Header from "@/components/header";
import "./globals.css";
import { fontVariables } from "@/lib/fonts";
import ActiveSectionContextProvider from "@/context/active-section-context";
import Footer from "@/components/footer";
import ThemeSwitch from "@/components/theme-switch";
import ThemeContextProvider from "@/context/theme-context";
import { Toaster } from "react-hot-toast";
import type { Metadata } from "next";

// Production URL is the sensible default. VERCEL_URL is the *deployment-specific*
// hostname, so using it made canonical/OG URLs resolve against a preview host;
// NEXT_PUBLIC_SITE_URL still overrides for anyone who needs it.
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://achrafrejouan.vercel.app";

const title = "Achraf Rejouan — Software Developer";
const description =
  "Backend engineer building secure, event-driven systems with Spring Boot, Kafka, and AI-integrated platforms. Selected work, background, and contact.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  authors: [{ name: "Achraf Rejouan" }],
  creator: "Achraf Rejouan",
  alternates: { canonical: "/" },
  // og:image is supplied by app/opengraph-image.tsx (1200×630), resolved against
  // metadataBase — so no manually-listed square image here anymore.
  openGraph: {
    title,
    description,
    url: "/",
    siteName: "Achraf Rejouan",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

// Runs before first paint: applies the saved/preferred theme and marks the
// document as JS-capable, so dark-mode users never see a flash of light theme
// and no-JS users still get fully visible (un-hidden) content.
const themeScript = `(function(){try{var t=localStorage.getItem("theme");var d=t==="dark"||(!t&&window.matchMedia("(prefers-color-scheme: dark)").matches);document.documentElement.classList.toggle("dark",d);}catch(e){}document.documentElement.classList.add("js");})();`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={fontVariables} suppressHydrationWarning>
      <body className="relative pt-28 sm:pt-36">
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />

        <a
          href="#content"
          className="sr-only rounded-sm bg-ink px-4 py-2 text-paper focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[1000]"
        >
          Skip to content
        </a>

        <ThemeContextProvider>
          <ActiveSectionContextProvider>
            <Header />
            {children}
            <Footer />

            <Toaster
              position="top-right"
              toastOptions={{
                style: {
                  background: "var(--ink)",
                  color: "var(--paper)",
                  borderRadius: "var(--r-1)",
                  fontSize: "var(--step-meta)",
                },
              }}
            />
            <ThemeSwitch />
          </ActiveSectionContextProvider>
        </ThemeContextProvider>
      </body>
    </html>
  );
}
