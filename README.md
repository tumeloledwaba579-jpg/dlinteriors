# dl interiors

Marketing + portfolio site for an interior design studio in Johannesburg/Pretoria, with a small admin area for editing content.

**Live:** https://www.dlinteriorarch.co.za

> **Start here**
> - Change text, projects or contact info without code → [`docs/EDITING-CONTENT.md`](docs/EDITING-CONTENT.md)
> - Something broke? → [`docs/PITFALLS.md`](docs/PITFALLS.md) (every problem we've hit, with the fix)
> - Why those problems happened → [`docs/LESSONS-LEARNED.md`](docs/LESSONS-LEARNED.md)

## Stack
TanStack Start (React) · Tailwind + shadcn/ui · Supabase (auth, database, storage) · Cloudflare Workers.

## Run locally
```bash
npm install --legacy-peer-deps
# .env (committed) already holds the public Supabase URL + publishable key
npm run dev
```
Useful checks: `npx tsc --noEmit` (types), `npm run lint`, `npm run build`.

## Deploy
Pushing to `main` runs `.github/workflows/deploy.yml`, which builds with npm and deploys the Worker with Wrangler. That workflow is the **only** intended deploy path. (If Cloudflare's own "Workers Builds" is also connected, see the lockfile entry in `docs/PITFALLS.md`.)

## Admins
The owner's email is auto-granted admin on first sign-in. To add more admins use **Admin → Users**, or add the email to the allow-list (see `docs/EDITING-CONTENT.md`).

## Lockfiles
Only `package-lock.json` (npm). After any dependency change run `npm install --legacy-peer-deps` and commit it. `bun.lock` was removed once Cloudflare's own Git build was disconnected; don't re-add it.
