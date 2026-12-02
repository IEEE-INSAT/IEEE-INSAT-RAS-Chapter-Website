# IEEE RAS INSAT — Chapter Website

https://github.com/IEEE-INSAT/IEEE-INSAT-RAS-Chapter-Website.git

Website of the IEEE Robotics and Automation Society — INSAT Student Branch Chapter.

**Live site**: https://ras-insat.ieee.tn

## Stack

A static single-page app: React 19, React Router 7, Tailwind CSS 4 and Motion, built with Vite.
`npm run build` writes plain files to `dist/` (`index.html`, `assets/` and the contents of
`public/`), so the site runs on any web host — no Node server needed.

## Development

You need Node.js 20.19+ (22 recommended) and npm.

```sh
npm ci            # install the exact versions in package-lock.json
npm run dev       # local site with hot reload
npm test          # content and routing checks
npm run build     # type-check, then build to dist/
npm run preview   # serve dist/ locally
```

## Deployment

Every push to `main` runs [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml):
install → test → build → upload `dist/` over FTP to `/ras-insat.ieee.tn/` on `ftp.smart-sfax.org`.
If a test or the type-check fails, nothing is uploaded and the live site stays as it was.
The workflow can also be started by hand from the repository's **Actions** tab.

The repository (or the IEEE-INSAT organisation) needs two secrets, the same ones the other
chapter sites use:

| Secret | Value |
| --- | --- |
| `ftp_username` | FTP account user |
| `ftp_password` | FTP account password |

`public/.htaccess` is uploaded with each deploy. It sends addresses such as `/about` to the app
(so refreshing a page never gives a 404) and keeps the cPanel PHP block that was on the server.

## Project structure

```
index.html                  page shell: default title, description, social tags, fonts
public/                     copied as-is to the web root (.htaccess, favicon, robots.txt)
src/
  main.tsx                  starts the app
  routes.tsx                every URL → page, plus redirects from the previous site's addresses
  pages/                    one file per page (Home, About, Events, Impact, Contact, Join, 404)
  components/layout/        header + page area + footer, scroll handling, error screen
  components/home/          sections of the home page
  components/site/          shared building blocks (buttons, gallery, collage, animations)
  content/                  all chapter facts, texts and photo lists
  assets/ras/               photos, logos and the hero video
  lib/                      helpers (page title/description, class names)
  test/                     tests run before every deploy
```

### Editing content

Chapter facts — figures, events, awards, board, contact details — live in `src/content/site.ts`
and `src/content/pages.ts`. Items flagged `toConfirm` / `resultsToConfirm` are kept as notes and are
never shown on the site until the flag is removed. To add a photo, put it in `src/assets/ras/`,
import it in the content file and reference it where it should appear.

### Adding a page

1. Create `src/pages/MyPage.tsx` exporting a component that calls `usePageMeta(...)`.
2. Add it to `src/routes.tsx`.
3. Add it to `nav` in `src/content/site.ts` if it belongs in the menu.
