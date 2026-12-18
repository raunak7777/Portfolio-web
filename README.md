# Raunak Ahmed · Portfolio

Personal portfolio site: experience, projects, skills, education, publications, certifications and contact.

Built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4 and shadcn/ui. Motion comes from GSAP + Lenis (parallax header and smooth scroll), Framer Motion (project stack, rolling headline) and small WebGL shaders (liquid nav and button).

## Develop

```bash
npm install
npm run dev     # http://localhost:3000 
npm run lint
npm run build   # production build, the same one Vercel runs
```

## Edit content 

All text, links and images live in [`src/lib/portfolio.ts`](src/lib/portfolio.ts). In the About story, wrap a phrase in `**…**` to highlight it.

## Structure

```
src/
  app/                  layout, page, metadata, favicon (icon.svg) and share image (opengraph-image.tsx)
  assets/               logos and parallax layers, bundled and optimised by next/image
  components/
    ui/                 reusable components (shadcn, parallax, carousels, timeline, nav, buttons)
    portfolio/          site nav, page sections and shared section primitives
  lib/
    portfolio.ts        site content
    smooth-scroll.ts    scrollToId(), shared by the nav and buttons
public/videos/          background videos for the certification cards
```

## Deploy

The site is static and needs no environment variables. On Vercel, `VERCEL_PROJECT_PRODUCTION_URL` (set automatically) is used for absolute share-image URLs.

- **GitHub + Vercel (recommended):** push this folder to a GitHub repo, then import it at vercel.com/new. Every push to `main` redeploys.
- **Vercel CLI:** `npx vercel login`, then `npx vercel --prod` from this folder.
