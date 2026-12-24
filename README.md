# Aarav Shukla’s portfolio

A single-page portfolio with static case studies at `/projects/[slug]`. Built with Next.js App Router, strict TypeScript, Tailwind CSS, Geist, Motion, next-themes, Lucide, and Simple Icons. GitHub activity is optional. There is no database or separate API service.

## Run locally

Use Node.js 24 and npm. In PowerShell, use `npm.cmd` if script execution is restricted.

```sh
npm ci
npm run dev
```

Visit http://localhost:3000. The site works without environment variables. Use Ctrl+K or Cmd+K to navigate, arrow keys to select an action, Enter to activate, and Escape to close. The mobile menu opens the same searchable list.

| Command | Purpose |
| --- | --- |
| npm run lint | Check the source with ESLint |
| npm run typecheck | Generate Next route types and check TypeScript |
| npm test | Run isolated GitHub adapter tests with Node |
| npm run build | Generate the production site |
| npm start | Serve a production build |
| npx prettier --write src tests | Format the code |

## Environment and GitHub

Copy `.env.example` to `.env.local` for local configuration. Keep secrets out of source control and browser code.

| Variable | Value |
| --- | --- |
| GITHUB_USERNAME | GitHub login, initially Aarav-Shukla based on the origin remote |
| GITHUB_TOKEN | Server-only GitHub personal access token for the GraphQL API |
| SITE_URL | Canonical HTTPS origin for metadata, sitemap and robots. Defaults to the Vercel production host or localhost |

Set GITHUB_USERNAME locally and in Vercel to enable the chart. With just the username, the server reads GitHub’s public profile calendar and checks that the dates are continuous and the counts match the displayed total. This depends on GitHub’s HTML structure. For the supported GraphQL API, set GITHUB_TOKEN to an expiring GitHub token with read access to public profile data. Never prefix the token with NEXT_PUBLIC_.

Restart development or rebuild after configuration changes. The calendar refreshes hourly. Use the arrow keys on the grid to inspect dates. Missing usernames, failed requests, or incomplete calendar data show an unavailable message. If the chart is unavailable, check connectivity and the configured login. If using GraphQL, also check token expiry.

## Content and assets

- Edit `src/data/personal.ts` for biography, current work, GitHub, email address, LinkedIn URL, photos and interests. Review the draft copy before publishing. Missing contact destinations are labelled unavailable. Set resume to `/documents/resume.pdf` after putting the PDF in `public/documents`.
- Place an optimized square portrait in `public/images` and set portrait to its URL such as `/images/aarav.webp`. It replaces the skyline in the hero and removes the temporary headshot tile from About. Fill in each personal photo’s src and descriptive alt.
- Add roles in display order in `src/data/experience.ts`. Supply verified dates, location, details, technologies and a logo under `public/logos`. Set `featured: true` for the highlighted role with details open by default. The current assets come from [IBC](https://x.com/IBCgies), [Illinois](https://cdn.brand.illinois.edu/favicon.html) and Gallagher’s site icon via Google’s favicon service.
- Edit grouped skills and icon imports in `src/data/skills.ts`.
- Append a unique URL-safe slug and project object in `src/data/projects.ts`. See `src/types/index.ts` for fields. Routes, navigation and sitemap follow this list. Set imageAlt to describe the artwork or screenshot. Set image and diagram to public image paths, repo and demo to verified URLs. Omit repo when the source is private or unavailable. Empty fields retain pending labels. Review the proposed designs before claiming implementation.
- Public files are accessible to everyone. Check images and PDFs for private information.

## Publish on Vercel

After approval, push the repository to GitHub and import it into Vercel. Use the Next.js preset, project root, Node 24 and default build settings. Configure environment variables for the intended environments. Deploy a preview and test mobile navigation, both themes, keyboard controls, actual links, calendar and case studies. Promote the reviewed build to production.

To use a custom domain, add the hostname in the project’s Domains settings. Apply the DNS records Vercel provides at your DNS host, verify the domain and HTTPS certificate, and redirect any alternate hostname to the primary one. Update SITE_URL to the final origin and redeploy. Verify /robots.txt, /sitemap.xml and /opengraph-image.
