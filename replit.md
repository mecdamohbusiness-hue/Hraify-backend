# Hrafi - حرفيين المغرب

A directory app for Moroccan craftsmen — users can search for craftsmen by trade and city, register as a craftsman, and admins can verify craftsman profiles.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 5000)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- Frontend: Vanilla JS + Vite (static-app)
- Build: esbuild (CJS bundle)

## Where things live

- `lib/db/src/schema/craftsmen.ts` — craftsmen table schema (source of truth)
- `artifacts/api-server/src/routes/craftsmen.ts` — all craftsmen API routes
- `artifacts/static-app/index.html` + `src/main.js` — Hrafi frontend (Arabic RTL, multilingual)

## API Routes

- `GET /api/craftsmen?search=&city=` — list craftsmen (sorted: verified first)
- `POST /api/craftsmen` — register a new craftsman
- `POST /api/craftsmen/:id/verify-request` — request verification
- `GET /api/craftsmen/pending` — list pending verification requests
- `POST /api/craftsmen/:id/approve` — admin: approve craftsman
- `POST /api/craftsmen/:id/reject` — admin: reject request

## Architecture decisions

- Contract-first API design via OpenAPI spec in `lib/api-spec`
- Drizzle ORM for type-safe DB queries; schema lives in `lib/db`
- Frontend uses vanilla JS (no framework) calling the REST API; no localStorage for craftsmen data
- Craftsmen sorted with verified profiles first in search results

## Product

- Search craftsmen by trade (plumber, electrician, carpenter, painter) and city
- Register as a craftsman with name, trade, city, and phone
- Request account verification by uploading ID documents
- Admin panel to approve or reject verification requests
- Multilingual: Arabic (RTL), French, English

## Gotchas

- Always run `pnpm --filter @workspace/db run push` after schema changes before restarting the API server
