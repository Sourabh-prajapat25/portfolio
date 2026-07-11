# Sourabh Prajapat — Portfolio

## Project Overview
- **Name**: Sourabh Prajapat Portfolio
- **Goal**: A premium, highly-animated personal portfolio site that feels like a product website (Apple / Linear / Vercel / Framer style) rather than a typical developer portfolio.
- **Owner**: Sourabh Prajapat — Full Stack Developer, SDE, AI & ML Engineer, Data Analyst (Indore, India)

## Tech Stack
- **Vite + React 18 + TypeScript** (SPA) — chosen instead of Next.js App Router because Cloudflare Pages/Workers cannot run the Node.js SSR runtime Next.js App Router requires. Same visual/animation outcome, deployed on the same edge platform.
- **Tailwind CSS** for styling with custom design tokens (bg `#050816`, card `#0B1120`, primary `#7C5CFC`, secondary `#00D9FF`, accent `#00FFA3`)
- **Framer Motion** for section/component animation (fade-ins, reveal text, shared-layout nav pill, scroll progress)
- **Lenis** for smooth scroll
- **lucide-react** for icons
- **@emailjs/browser** for the contact form (currently placeholder IDs — see below)
- **Cloudflare Pages / Wrangler** as the deployment target

## Completed Features
- Animated Loader, sticky glass Navbar with active-section pill + mobile menu
- Hero with typing effect over roles, animated code window, floating tech icons, animated stat counters
- About section with 3D tilt profile card
- Journey Timeline (alternating layout, 6 milestones)
- Work Experience cards (Zetpeak, GDSC, Edunet Foundation)
- Featured Projects + full filterable/searchable All Projects grid (6 projects incl. FairLens AI, Quizania)
- Skills tabs with animated progress bars (8 categories)
- Tech marquee (dual-row, opposite directions)
- Certifications & Achievements grids
- GitHub stats section with graceful fallback UI if external stat images fail to load
- Resume preview/download section (PDF generated and stored at `public/assets/resume.pdf`)
- FAQ accordion
- Contact form (EmailJS, with simulated-success fallback while placeholder IDs are in place)
- Footer with quick links & socials
- Custom cursor, scroll progress bar, aurora background, animated grid background, back-to-top button
- SEO: meta tags, Open Graph/Twitter cards, `robots.txt`, `sitemap.xml`, `favicon.svg`

## Data Architecture
All content lives in typed data files under `src/data/`: `personal.ts`, `timeline.ts`, `experience.ts`, `projects.ts`, `skills.ts`, `certifications.ts`, `achievements.ts`, `faq.ts`. Components are purely presentational and consume this data — update content by editing these files only.

## Project Structure
```
webapp/
├── src/
│   ├── data/          # Typed content data files
│   ├── hooks/         # useLenis, useActiveSection, useCounter, useMousePosition
│   ├── lib/           # utils (cn, scrollToId, EASE)
│   ├── styles/        # globals.css (Tailwind + custom utilities/animations)
│   └── components/
│       ├── ui/        # Reusable animated primitives (Loader, MagneticButton, TiltCard, etc.)
│       ├── layout/     # Navbar, Footer
│       └── sections/   # Hero, About, Timeline, Experience, Projects, Skills, etc.
├── public/
│   ├── assets/resume.pdf
│   ├── static/projects/*.jpg
│   ├── favicon.svg, robots.txt, sitemap.xml
└── wrangler.jsonc, vite.config.ts, tailwind.config.js
```

## Local Development
```bash
npm install
npm run build
pm2 start ecosystem.config.cjs   # runs `wrangler pages dev dist` on port 3000
curl http://localhost:3000
```

## Not Yet Implemented / Known Gaps
- **EmailJS is using placeholder IDs** (`service_id` / `template_id` / `public_key`) in `src/components/sections/Contact.tsx`. Replace with real EmailJS credentials to enable actual email delivery; until then the form simulates a success response.
- **Not yet deployed to Cloudflare Pages production** — only verified locally via `wrangler pages dev`.
- Live demo links for individual projects (`live` field in `src/data/projects.ts`) are placeholders — add real deployed URLs as projects go live.
- Certification/achievement `credentialUrl` fields are empty placeholders.

## Recommended Next Steps
1. Add real EmailJS service/template/public key.
2. Deploy to Cloudflare Pages (`npm run deploy`) and update `sitemap.xml` / OG URLs with the real production domain.
3. Replace generated placeholder project images with real project screenshots once available.
4. Run a Lighthouse audit post-deploy and tune image sizes / lazy-loading further if needed.

## Deployment
- **Platform**: Cloudflare Pages (target) — Wrangler configured, not yet deployed to production
- **Status**: ✅ Local dev verified via PM2 + `wrangler pages dev`
- **Repo**: https://github.com/Sourabh-prajapat25/Sourabh-portfolio
