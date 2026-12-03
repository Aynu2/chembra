# Chembra Local Assistant

React / Express / tRPC / Drizzle starter, adapted from the Sandbox web-db-user template.

- `pnpm dev`: development server; honors `PORT` (default 3000).
- `pnpm build` / `pnpm start`: build and serve `dist/index.js` and `dist/public/`.
- `pnpm db:migrate`: apply checked-in migrations. `pnpm db:push`: generate and apply new schema changes. Generating SQL does not require `DATABASE_URL`; applying migrations does.
- `pnpm check` / `pnpm test`: types and application tests.

Vercel serves the static frontend and AI chat endpoint as a serverless function. Configure `MANUS_API_URL` and `MANUS_API_KEY` in the Vercel project environment variables; never commit them to GitHub. GitHub Pages remains a static-only fallback with AI chat disabled.

Netlify also deploys the static frontend. `netlify.toml` runs `pnpm run build:static`, publishes `dist/public`, and supports direct links to `/map` and `/services`. AI chat is disabled on this deploy because it does not run the Express backend.

Start with the Webdev skill's default-template guide. Platform login, storage, payments and service contracts live in its shared references; read the relevant capability before extending its helper.

`server/_core/publicConfig.ts` exposes only named public runtime values. Private keys stay server-side. The platform serves managed `/manus-storage/` assets; the application does not register a second proxy.

Platform configuration is readable and editable through `webdev.config`. Default settings are initial values, not enforced constraints. The agent may modify the files, commands and configuration or follow the flexible guide for another stack.
