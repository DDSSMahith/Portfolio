# D D S S Mahith · Engineering Portfolio

A responsive React and Vite portfolio with a pixel-slime assistant powered by Gemini. The application lives at the repository root.

## Local development

Use Node.js 22 and npm.

```sh
npm ci
npm run dev
```

Open the URL printed by Vite. To enable the assistant locally, copy `.env.example` to `.env` and set `GEMINI_API_KEY`. The key is read on the server. Keep `.env` out of Git.

```sh
npm run lint
npm test
npm run build
npm run preview
```

The Vite development and preview servers provide the same `/api/ask` endpoint used by the deployed site.

## Deploy on Vercel

1. Import `DDSSMahith/Portfolio` into Vercel and select the repository root as the project directory.
2. Use the Vite framework preset. The build command is `npm run build` and the output directory is `dist`, as configured in `vercel.json`.
3. Add `GEMINI_API_KEY` under **Settings → Environment Variables** for Production and, if desired, Preview. Redeploy after changing the variable.
4. Set `main` as the production branch. With the Git integration connected, pushes to `main` create production deployments and pull requests can create preview deployments.

The Vercel Function at `api/ask.js` handles Gemini requests server-side. The key never needs a `VITE_` prefix. Configure Gemini quotas and add platform-level rate limiting if the assistant receives substantial traffic.

Vercel documentation · [Vite](https://vercel.com/docs/frameworks/frontend/vite) · [Node.js Functions](https://vercel.com/docs/functions/runtimes/node-js) · [Environment variables](https://vercel.com/docs/environment-variables)

## Content and assets

- `profile.js` contains the portfolio text and the assistant’s context.
- `Image.jpg` and `D D S S Mahith.pdf` are imported directly from the repository root. Replacing either file updates the asset on the next build.
- `App.tsx`, `style.css`, `ProjectVisual.tsx`, `TechBadges.tsx`, `SlimeAssistant.tsx` and `slime.css` define the interface and animations.
- The project explorer uses local site captures in `assets/` for VeriSight and LexAssist. These are static captures of the public demos and can be replaced when the demos change. The Carbon preview is an illustration.
- Company logos live in `assets/companies/`. Project and experience content, technology tags and toolkit categories are in `profile.js`.
- The About section requests recent public repositories from the GitHub API and links to the profile when the API is unavailable.
- `server/portfolio-assistant.js` validates requests and calls Gemini. `api/ask.js` exposes it on Vercel.

The GitHub Actions workflow runs type checks, tests and the production build on pull requests and pushes to `main`.
