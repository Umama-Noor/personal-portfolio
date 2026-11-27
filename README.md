# Umama Noor — Personal Portfolio

Personal portfolio website of **Umama Noor**, a UI/UX Designer with 3+ years of experience designing web and mobile products — from user research and user flows to high-fidelity prototypes and design systems.

## Sections

- **Hero** — introduction, resume download and contact links
- **About** — profile summary, location and degree
- **Skills** — design tools, UX expertise, research and visual craft
- **Experience** — Metavystic, ItecExperts, Nextalytic and Oasis Infobyte
- **Projects** — VisionFrame AI, Nextalytic Website, Premier Vehicle App and LifeMatch, each linked to its Behance case study
- **Education** — B.Sc. Computer Systems Engineering, UET Peshawar
- **Contact** — ways to get in touch

## Built with

- [Next.js 14](https://nextjs.org/) (App Router) and React 18
- TypeScript
- Tailwind CSS
- Framer Motion for animations
- Lucide icons and Radix UI primitives

## Getting started

Requires Node.js 18 or later.

```bash
git clone https://github.com/Umama-Noor/personal-portfolio.git
cd personal-portfolio
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

| Command         | What it does                        |
| --------------- | ----------------------------------- |
| `npm run dev`   | Start the development server        |
| `npm run build` | Create a production build           |
| `npm run start` | Serve the production build          |

## Updating content

All portfolio content — personal info, skills, experience, projects and education — lives in one file:

```
src/lib/data.ts
```

Edit it and the site updates automatically. Each section's layout is in `src/components/sections/`.

## Project structure

```
public/                 Logos, images and the resume PDF
src/
  app/                  Layout, page and global styles
  components/
    sections/           Hero, About, Skills, Experience, Projects, Education, Contact, Footer
    ui/                 Reusable UI components (button, card, badge, tooltip…)
  lib/data.ts           All portfolio content
  types/                TypeScript types
```

## Connect

- Behance: [behance.net/umamanoor80](https://www.behance.net/umamanoor80)
- LinkedIn: [linkedin.com/in/umama-designer](https://www.linkedin.com/in/umama-designer)
- GitHub: [github.com/Umama-Noor](https://github.com/Umama-Noor)

---

© Umama Noor. All rights reserved.
