# Pavansrivatsa Meka — Portfolio

My personal portfolio site: software engineering, Salesforce development, projects, experience and certifications.

**Live site:** https://pavansrivatsa-portfolio.vercel.app

## Built with

- [Next.js](https://nextjs.org) (App Router) and React
- TypeScript
- Tailwind CSS
- [Motion](https://motion.dev) for animations
- [Simple Icons](https://simpleicons.org) for skill logos
- Hosted on [Vercel](https://vercel.com)

## Run it locally

You need Node.js 20 or later.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Updating the content

All text on the site (bio, skills, projects, experience, certifications, links) lives in one file: [`src/data/content.ts`](src/data/content.ts). Edit it, then commit and push; Vercel redeploys automatically.

Other files you may want to swap:

- `public/resume.pdf`: the resume behind the Resume button
- `public/emotional-analysis-paper.pdf`: the published paper
- `src/app/icon.svg`: the browser tab icon

## Project structure

```
src/
  app/            page, layout, global styles, icons
  components/     shared pieces (nav, dot portrait, project art, …)
    sections/     one file per page section
  data/           content.ts (all site content)
public/           PDFs and static files
```
