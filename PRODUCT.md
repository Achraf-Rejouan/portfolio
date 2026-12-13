# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: recruiters and hiring managers evaluating Achraf Rejouan — mostly for junior full-stack roles, and for backend roles where the depth shows. They arrive with limited time, scanning for evidence of capability and fit rather than reading everything.

## Product Purpose

A personal portfolio that presents Achraf Rejouan's work and gets him hired. Success means a visitor leaves convinced he can build hard, correct systems end to end and takes the next step — an interview or a message.

## Positioning

**Hybrid: a full-stack head over backend depth.** The site opens as a full-stack developer (PHP/Symfony/Laravel, TypeScript, Node, Spring Boot) so it matches the CV the visitor can download, and then proves the thing a neighbouring portfolio could not copy: backend work argued with measurements rather than adjectives — invariants enforced by database constraints, correctness proven under load and crash injection, and numbers stated plainly (5,000 concurrent accepts with zero double assignments; ~6.1 s recovery across five SIGKILL chaos runs with 0 orders lost; 285,000 events rebuilt in 46 s; 788 ms → 7 ms; 50 parallel requests → one ticket).

## Operating Context

- The site is one page with anchored sections: Home, About, Projects, Skills, Experience, Contact (`lib/data.ts` holds the section list and all structured content).
- Visitors reach it from a CV, a job application, LinkedIn or GitHub; the CV itself is downloadable from the hero and is the same document being sent to employers.
- Contact happens through a working contact form (Resend-backed, `actions/sendEmail.ts`) and through LinkedIn / GitHub links.
- Content is edited in source: `lib/data.ts` for projects, experience, credentials and skills; `components/*.tsx` for prose sections.

## Capabilities and Constraints

- Sections: hero/intro, about, projects, skills (stack), experience (background + credentials), contact — all on a single scrolling page with active-section tracking.
- Six projects with tags, links and screenshots; six background entries (two education, two Arabsoft internships, one client contribution, plus the current master's).
- Certifications and languages render as closing rows of the Background section.
- Contact form with validation, feedback and email delivery via Resend (`email/contact-form-email.tsx`).
- Light and dark mode with a theme switch (`context/theme-context.tsx`).
- Downloadable CV at `public/CV.pdf` — one file, one URL; it must stay in step with the CV sent to employers.
- Scroll-based reveal animations and a mobile menu.
- Stack: Next.js 13 (App Router), TypeScript, Tailwind CSS, react-icons, react-hot-toast.
- Run with `npm run dev`; build with `npm run build`.
- No undecided facts recorded.

## Brand Commitments

- Name: Achraf Rejouan, presented as "Achraf Rejouan / Full-Stack Developer".
- Voice: plain, factual, evidence-first — no hype. Headline: "I build full-stack web systems — and backends that hold up under failure."
- Spoken tone rules (from the user's own writing guide): evidence first; never inflate — if it wasn't measured, don't imply it was; no buzzword voice; technical depth is the differentiator, not the number of logos.
- Assets that identity depends on: portrait cutout `public/imageME_cutout.png`, CV `public/CV.pdf`.
- Dark/light theming is part of the identity, not decoration.

## Evidence on Hand

Real content already in the repo, to be used as-is and never fabricated beyond:

- Projects: Wassal, TalentMatcher (18/20, defended June 2026), IDAP (live at idap-web.vercel.app), TicketTriage (Symfony, repo only), MediTrack (repo), fa-dhakker (live at fa-dhakker.vercel.app) — with screenshots in `public/` for TalentMatcher, MediTrack and fa-dhakker; Wassal, IDAP and TicketTriage have none.
- Background: ISID master's 2026–2028 (in progress), Laravel/Bagisto e-commerce contributor 2026–present, Arabsoft PFE Feb–May 2026, Licence 2024–2026 (Excellent), Arabsoft internship Jan–Feb 2025, ISET Djerba 2022–2024 (attended, transferred — no degree).
- Certifications: ISTQB-syllabus testing (GOMYCODE), HackerRank Software Engineer & REST API (Intermediate), Cisco, IBM, Anthropic.
- Languages: Arabic native, English B2, French A2–B1.
- GitHub: github.com/Achraf-Rejouan — LinkedIn: linkedin.com/in/achraf-rejouan.
- Absent: no testimonials, no client list, no press, no pricing — do not invent them.

## Product Principles

1. Evidence over adjectives — every claim about capability carries a measurement or a concrete fact.
2. The projects are the argument; chrome around them stays out of the way.
3. Honesty is the brand — nothing is written that the repo cannot back up, and nothing is measured that isn't claimed to be.
4. The CV path and the contact path are always one click away, and the downloadable CV never contradicts the page around it.
5. Both themes are first-class; neither is an afterthought.

## Accessibility & Inclusion

Not established by the user; no required standard recorded. Existing code uses semantic sections, aria labels on icon-only controls and labelled form fields — preserve that baseline.
