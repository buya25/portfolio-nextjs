# Yabs Mullo Ouma — Portfolio (Next.js)

Next.js (App Router) + TypeScript rebuild of
[portfolio-v2-zeta-tawny-88.vercel.app](https://portfolio-v2-zeta-tawny-88.vercel.app/),
mirroring the live site's content and extending it with an MDX-powered Insights
section and the completed Google Project Management Professional Certificate.

## Develop

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm start       # serve production build
```

## Structure

- `src/app/page.tsx` — home: hero, flagship Job Card Register deep-dive, three
  case studies, projects, experience timeline, skills, certifications,
  education, languages, contact + CV downloads.
- `src/app/insights/` — Insights index and `[slug]` article pages.
- `content/insights/*.mdx` — blog posts (MDX + frontmatter, rendered with
  `next-mdx-remote`). Add a file there to publish a post.
- `src/lib/data.ts` — all portfolio content in one typed place.
- `public/cv/` — the five CV variants (Markdown downloads).
- `src/app/opengraph-image.tsx` — generated Open Graph share image.
- Dark/light theme toggle (persisted, respects `prefers-color-scheme`).

## Deploy

See [DEPLOY.md](./DEPLOY.md) — steps for GitHub (`buya25`) + Vercel, including
how to keep the same `portfolio-v2-zeta-tawny-88.vercel.app` URL.
