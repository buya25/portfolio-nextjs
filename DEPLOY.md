# Deploying this portfolio (GitHub buya25 + Vercel)

This project is a standard Next.js (App Router) site. It is **build-only** in this
workspace — nobody has logged into your accounts or deployed anything. Follow the
steps below under your own GitHub (`buya25`) and Vercel accounts.

## Option A — Keep the same URL (portfolio-v2-zeta-tawny-88.vercel.app)

The current live site is a Vercel project that already owns the URL
`portfolio-v2-zeta-tawny-88.vercel.app`. Point that same project at this new
codebase and the URL stays identical:

1. Push this folder to a GitHub repo (see "Push to GitHub" below) — e.g. a new
   repo `buya25/portfolio-nextjs`, or the repo the existing Vercel project is
   already connected to.
2. In the Vercel dashboard, open the **existing** project that serves
   `portfolio-v2-zeta-tawny-88.vercel.app`.
3. Go to **Settings → Git** and connect it to the repo from step 1 (if it is a
   different repo than before, disconnect the old one first).
4. Set **Root Directory** to the repo root (or to `portfolio-nextjs` if you push
   it as a subfolder of a larger repo).
5. Framework preset: **Next.js** (auto-detected). Build command `npm run build`,
   install command `npm install` — defaults are correct.
6. **Deploy** (Deployments tab → ⋯ → Redeploy, or just push a commit). When the
   deployment finishes, `https://portfolio-v2-zeta-tawny-88.vercel.app` serves
   this Next.js build.
7. Optional: set the environment variable `NEXT_PUBLIC_SITE_URL` to
   `https://portfolio-v2-zeta-tawny-88.vercel.app` in Settings → Environment
   Variables so Open Graph/canonical URLs are exact, then redeploy.

> Note: swapping the existing project's repo replaces the old static site
> entirely. The old site's content is fully mirrored (and extended) here, so
> nothing is lost.

## Option B — New Vercel project / new URL

1. Push to GitHub (below).
2. Vercel dashboard → **Add New → Project** → import `buya25/portfolio-nextjs`.
3. Accept the Next.js defaults and Deploy. You get a new
   `*.vercel.app` URL (rename the project in Settings → General to change the
   subdomain, e.g. `yabs-mullo.vercel.app` if available).
4. Set `NEXT_PUBLIC_SITE_URL` to the new URL and redeploy.
5. Optionally redirect or retire the old project afterwards.

## Push to GitHub

From this folder (`~/workspace/portfolio-nextjs`):

```bash
git init
git add .
git commit -m "Rebuild portfolio in Next.js (App Router + MDX insights)"
# Create an empty repo named portfolio-nextjs at https://github.com/new first, then:
git remote add origin https://github.com/buya25/portfolio-nextjs.git
git branch -M main
git push -u origin main
```

## Custom domain (later, optional)

A custom domain like `yabsmullo.dev` (~$10–15/yr) can be attached in Vercel →
Project → Settings → Domains once purchased; Vercel handles the TLS
certificate automatically.

## Local development

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build check
npm start       # serve the production build
```

## Adding an Insights post

Create `content/insights/<slug>.mdx` with frontmatter:

```mdx
---
title: "Post title"
series: "#150"
topic: "SQL"
date: "2026-12-27"
excerpt: "One-line summary shown on cards."
linkedin: "https://www.linkedin.com/..."   # optional
---

Post body in Markdown/MDX…
```

Commit and push — Vercel rebuilds automatically. The post appears on `/insights`
and the home page's latest-posts row.
