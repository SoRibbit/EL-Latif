# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

```bash
npm run dev        # Dev server at http://localhost:3000
npm run build      # Production build
npm run lint       # ESLint (v9, flat config)
npm run seed       # Seed MongoDB with sample data (npx tsx scripts/seed.ts)
```

No test framework is configured.

## Tech Stack

- **Next.js 16.2.1** (App Router) — has breaking changes from earlier versions; read `node_modules/next/dist/docs/` before writing new features
- **React 19.2.4**, TypeScript 5, Tailwind CSS v4
- **MongoDB** via Mongoose 9 — singleton connection in `src/lib/db.ts`
- **NextAuth v5 beta** (5.0.0-beta.30) — Credentials provider, JWT sessions, role-based access
- **next-intl 4.8** — single Arabic locale ("ar"), messages in `src/messages/ar.json`
- **shadcn** (radix-nova style, RTL: true) — components in `src/components/ui/`
- **React Hook Form + Zod 4** — all validation schemas use Arabic error messages (`src/lib/validations/`)
- **Fonts**: Cairo (Arabic), Inter (Latin)

## Architecture

### Routing
All pages live under `src/app/[locale]/` (locale is always "ar"). Middleware (`src/middleware.ts`) handles locale routing via next-intl.

### Key directories
- `src/app/api/` — RESTful route handlers (rates, materials, faqs, applications, auth)
- `src/models/` — Mongoose schemas: User, Application, TransportRate, Material, FAQ
- `src/lib/auth.ts` — NextAuth config (Credentials provider, JWT/session callbacks)
- `src/lib/db.ts` — MongoDB connection (cached globally to avoid leaks in serverless)
- `src/lib/validations/` — Zod schemas with Arabic messages
- `src/i18n/` — config, routing (exports `Link`), request config
- `src/components/` — `ui/` (shadcn), `home/`, `admin/`, `join/`, `layout/`, `shared/`

### Data flow
- Public pages fetch from API routes (GET /api/rates, /api/materials, /api/faqs)
- Admin routes require `session.user.role === "admin"` — checked in each route handler via `auth()`
- Home page uses ISR with 60s revalidation
- Admin registration is gated by `ADMIN_INVITE_CODE` env var

### Env vars
`MONGODB_URI`, `NEXTAUTH_SECRET`, `NEXTAUTH_URL`, `ADMIN_INVITE_CODE`, `WHATSAPP_NUMBER`, `NEXT_PUBLIC_WHATSAPP_NUMBER`

## Conventions

### RTL (see AGENTS.md for full rules)
- CSS logical properties only: `ps-*`/`pe-*`, `ms-*`/`me-*`, `start-*`/`end-*`, `text-start`/`text-end`
- Never hardcode `left`/`right` in RTL contexts
- JSX source order = visual RTL order (first child renders rightmost)

### Code patterns
- Path alias: `@/*` maps to `src/*`
- Mongoose interfaces prefixed with `I` (IUser, IApplication, etc.)
- Route handlers: `export async function GET/POST/PUT/DELETE(req)`
- All API errors return Arabic messages
- `cn()` utility from `src/lib/utils.ts` for Tailwind class merging
- Use `Link` from `@/i18n/routing` (not `next/link`) for locale-aware navigation
