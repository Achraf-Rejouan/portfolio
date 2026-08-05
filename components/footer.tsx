import React from "react";

const socials = [
  { label: "Email", href: "mailto:achrafrejouan@gmail.com" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/achraf-rejouan/" },
  { label: "GitHub", href: "https://github.com/Achraf-Rejouan" },
];

export default function Footer() {
  return (
    <footer className="w-full">
      <div className="wrap">
        <div className="rule-t flex flex-col gap-4 py-10 sm:flex-row sm:items-center sm:justify-between">
          {/* --ink-faint (5.4:1) fixes the old text-gray-500 on gray-50 (4.0:1). */}
          <small className="text-meta text-ink-faint">
            © 2026 Achraf Rejouan. All rights reserved.
          </small>

          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="link-underline inline-flex min-h-11 items-center text-meta text-ink-muted sm:min-h-0"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
