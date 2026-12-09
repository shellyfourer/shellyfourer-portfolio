# Shelly Fourer · Portfolio

Source code for [shellyfourer.com](https://shellyfourer.com), my personal site. I'm a software engineering student and creative developer, half artist, half engineer. The site has my projects, a blog and a newsletter.

## Pages

- **Home**: hero, about, featured projects, social feeds, latest blog posts and contact
- **About**: background, tech stack and a git-log style timeline
- **Projects**: carousel of my work, filterable by category (designed+built, e-commerce, the-lab)
- **Blog**: MDX posts with syntax-highlighted code and a newsletter signup

## Built with

- [Next.js 16](https://nextjs.org) (App Router) and React 19
- TypeScript
- Tailwind CSS v4
- [Motion](https://motion.dev) for animations
- MDX (`next-mdx-remote`, `rehype-pretty-code`, Shiki) for blog posts
- [Resend](https://resend.com) for the newsletter and welcome email
- YouTube Data API and Instagram API for the social feeds
- Vercel for hosting, analytics and speed insights

## Getting started

Requires Node 20+ and [pnpm](https://pnpm.io).

```bash
pnpm install
pnpm dev        # http://localhost:3000
```

### Environment variables

Create `.env.local` in the project root.

| Variable                 | Used for                                                      |
| ------------------------ | ------------------------------------------------------------- |
| `RESEND_API_KEY`         | Newsletter signups and sending. **Required for `pnpm build`** |
| `RESEND_SEGMENT_ID`      | Resend segment that subscribers are added to                  |
| `YOUTUBE_API_KEY`        | Latest YouTube videos on the home page                        |
| `INSTAGRAM_ACCESS_TOKEN` | Instagram posts on the home page                              |

## Scripts

| Command                | What it does                                          |
| ---------------------- | ----------------------------------------------------- |
| `pnpm dev`             | Start the dev server                                  |
| `pnpm build`           | Production build                                      |
| `pnpm start`           | Serve the production build                            |
| `pnpm lint`            | Run ESLint                                            |
| `pnpm format`          | Format everything with Prettier                       |
| `pnpm format:check`    | Check formatting without writing                      |
| `pnpm send-newsletter` | Send a newsletter to subscribers (reads `.env.local`) |

## Project structure

```
content/blog/        MDX blog posts
public/              static assets and project screenshots
scripts/             one-off scripts (newsletter sending)
src/app/             routes: home, about, projects, blog, api/newsletter
src/components/      UI, grouped by page (home, about, projects, blog, shared)
src/lib/             data and helpers (projects, blog, socials, API clients)
```

### Adding a project

Add an entry to `src/lib/projects.ts`. Put the screenshot in `public/projects/` as `.webp` and import it at the top of the file. Projects without an image get a placeholder.

### Writing a blog post

Add an `.mdx` file to `content/blog/`. The file name becomes the URL slug.

```yaml
---
title: 'Post title'
description: 'One or two sentences for the card and SEO'
date: 'YYYY-MM-DD'
author: 'Shelly Fourer'
tags: ['tag-one', 'tag-two']
coverImage: '/blog/post-slug/cover.webp' # optional
draft: true # optional, hides the post in production
---
```

## Contact

- Website: [shellyfourer.com](https://shellyfourer.com)
- Email: [shellyfourer@gmail.com](mailto:shellyfourer@gmail.com)
- LinkedIn: [linkedin.com/in/shellyfourer](https://linkedin.com/in/shellyfourer)
- GitHub: [github.com/shellyfourer](https://github.com/shellyfourer)
