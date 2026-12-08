<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# PizzaHub client

Next.js 16 App Router client in JavaScript/JSX (no TypeScript). Uses Tailwind CSS v4, shadcn "base-nova" UI on Base UI, Better Auth + MongoDB.

## Commands

- `npm run dev` — Turbopack dev server.
- `npm run build` / `npm start` — production build and serve.
- `npm run lint` — runs bare `eslint` (v9 flat config). There is no `next lint`.
- No test runner or typecheck script is configured. Do not invent test commands; verify with `npm run lint`, `npm run build`, and the dev server.
- Use npm; `package-lock.json` is the lockfile.

## Setup

- Requires a gitignored `.env` with `DB_URI`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`.
- Google sign-in also reads `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` (`src/lib/auth.js`); these are not currently in `.env`.
- MongoDB database name is hardcoded to `pizza-hub` in `src/lib/auth.js`.
- Alias `@/*` maps to `src/*`.

## Framework quirks

- Next 16 calls middleware **Proxy**: create `src/proxy.js` exporting `proxy`, not `middleware.js`.
- `next.config.mjs` enables `cacheComponents`, `partialPrefetching`, and `reactCompiler`. With Cache Components, uncached session/dynamic reads must stream behind `<Suspense>` (or be cached with `"use cache"`); see `node_modules/next/dist/docs/01-app/02-guides/authentication-with-cache-components.md`.
- Tailwind v4 is CSS-first (`@import "tailwindcss"` in `src/app/globals.css`). There is no `tailwind.config.*`; do not add one. CSS is processed by `@tailwindcss/turbopack` via the Turbopack rule in `next.config.mjs`.

## UI

- `src/components/ui/*` are generated shadcn components built on `@base-ui/react` (not Radix). Add more with `npx shadcn add <name>`; `components.json` has `tsx: false`, so they generate `.jsx`.
- Do not hand-edit generated primitives unless the change belongs to the app.
- `src/lib/utils.js` re-exports `cn` from the `cn` npm package; generated components import `{ cn } from "cn"` directly.

## Auth and routing

- Server config: `src/lib/auth.js`. Client helpers (`signIn`, `signUp`, `useSession`, `authClient`): `src/lib/auth-client.js`. Handler: `src/app/api/auth/[...all]/route.js`.
- The user `role` field is `input: false` with default `"customer"`, so the role sent by the signup form is ignored — all email signups become customers. Vendor/admin assignment must happen server-side.
- `src/app/layout.js` renders `<NavbarGate />` and `<ToastContainer />` globally; the gate hides the site navbar on `/dashboard/*` so the dashboard sidebar owns the viewport.
- Route groups: `src/app/(auth)/{signin,signup}` and `src/app/(dashboard)/` (layout only so far).
