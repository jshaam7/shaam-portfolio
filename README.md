# Shaam’s portfolio

[Visit the site](https://shaam-portfolio.vercel.app) · Next.js App Router, TypeScript and CSS

Choose a point on the homepage chart to explore analytics, AI or community work. Use Next and Previous to move through a tour or Escape to exit.

## Development

Use Node 22 or 24. Run `npm ci` and `npm run dev`, then visit http://localhost:3000. Run `npm run build` and `npm start` to test production.

Edit `src/data/portfolio.ts` for content, links and the update date. Add a verified GitHub slug to `repos` with a title, tools and summary. To feature it, add an entry to `projects` with a unique ID. Tour stops in `src/app/live.tsx` reference those IDs.

To deploy, use `npx vercel login`, link the existing project with `npx vercel link`, then run `npx vercel --prod`.

## Security and privacy checklist

- Run `npm audit` and review the lockfile before publishing dependency updates.
- Review `git diff --cached` and all staged filenames. Keep credentials, environment files, build output and Vercel settings out of Git.
- Treat every committed file as public. Check résumé text, metadata, embedded files and links for private details. Use only the public PDF. Keep employer descriptions general and exclude internal data, documents and results.
- The site publishes a contact email and profile links. It uses mailto, locally hosted Manrope (SIL OFL) and curated repository data. No application analytics, tracking scripts, contact database or API keys are required. Hosting providers and external sites may log requests.
- Check live response headers with `curl -I https://shaam-portfolio.vercel.app`. Framing, referrer disclosure and device permissions are restricted in `next.config.ts`.
- Test mobile layout, keyboard navigation, reduced motion, tour destinations and the deployed PDF after changes.
