# Atelier Store

Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · Better Auth · Drizzle ORM · Neon Postgres

## Setup

```bash
npm install
cp .env.example .env.local   # fill in DATABASE_URL and BETTER_AUTH_SECRET (npx auth secret)
npm run dev
```

## Structure

```
src/
  env.ts                        # zod-validated server env (fails fast on missing vars)
  db/index.ts                   # Drizzle client over Neon HTTP driver
  db/schema/index.ts            # schema barrel (empty, no tables yet)
  lib/auth.ts                   # Better Auth server instance (Drizzle adapter, pg)
  lib/auth-client.ts            # Better Auth React client
  app/api/auth/[...all]/route.ts  # Better Auth route handler
drizzle.config.ts               # drizzle-kit config (reads .env.local)
```

## Scripts

| Script | Purpose |
| --- | --- |
| `dev` / `build` / `start` | Next.js |
| `lint` / `typecheck` | ESLint / `tsc --noEmit` |
| `auth:generate` | Generate Better Auth tables into `src/db/schema/auth.ts` |
| `db:generate` / `db:migrate` | Create / apply SQL migrations in `./drizzle` |
| `db:push` / `db:studio` | Push schema directly / open Drizzle Studio |

## Next steps

Better Auth needs its tables before `/api/auth/*` will respond:

1. `npm run auth:generate`, then add `export * from "./auth";` to `src/db/schema/index.ts`
2. `npm run db:generate && npm run db:migrate`
