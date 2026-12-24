# Working on this portfolio

- Keep the homepage and dynamic project pages in src/app. Use server components by default. Keep interactive controls, scroll effects and the calendar isolated in client components.
- Store editable content in src/data and shared project types in src/types. Keep slugs stable. Never invent dates, accomplishments, stats or shipped features. Preserve status and unavailable states until verified replacements exist.
- Use strict TypeScript and format with Prettier. Reuse the existing project preview, tags, shell and contact components. Add dependencies only for a concrete need.
- Keep the GitHub adapter server-only. Preserve the timeout, hourly revalidation, and distinction between zero contributions and missing data. Avoid logging tokens or committing local configuration.
- Follow the warm neutral palette, purple accents, Geist typography and mobile-first spacing in globals.css. Check both themes, visible focus, keyboard navigation, reduced motion, image descriptions and small screen wrapping.
- Run npm run lint, npm run typecheck, npm test and npm run build. Inspect production routes and check Lighthouse when changing rendering or dependencies. Keep local audit files under .qa.
- Update README when setup changes. Never push or deploy without explicit approval.


<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
