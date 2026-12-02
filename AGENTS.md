<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

- All chapter facts (stats, domains, projects, milestones, partners, contact) live in `src/content/site.ts`; items needing verification carry `toConfirm`/`resultsToConfirm` flags so unverified facts are never shown as confirmed.
- Shared visual primitives live in `src/components/site/` (RasButton, PhotoCollage, motion-bits); home sections live in `src/components/home/`. Animations use `motion` and respect reduced motion.
- The site is a static Vite + React Router single-page app (no SSR, no server code). Pages live in `src/pages/` and are registered in `src/routes.tsx`; each page sets its title and description with `usePageMeta`. `routes.tsx` also redirects the previous site's addresses (`/activities`, `/awards`, `/nrw`, ...) — keep those redirects.
- Deployment: every push to `main` runs `.github/workflows/deploy.yml` (npm ci → test → build → FTP upload of `dist/` to `/ras-insat.ieee.tn/`). Keep `npm test` and `npm run build` passing; a failure blocks the deploy. `public/.htaccess` replaces the server's copy on each deploy and must keep the cPanel PHP block and the SPA fallback rules.
- Use npm (`package-lock.json`); internal links use React Router's `Link` with `to="/page#section"`. `src/test/app-routing.test.tsx` checks every internal link and `#section` target.
