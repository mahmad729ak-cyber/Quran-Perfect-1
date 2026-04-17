# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Quran App (artifacts/quran-app)

A full-featured React + Vite Quran app with:
- **Theme**: Green/gold Islamic theme, light/dark mode
- **Data**: Juz 30 surahs hardcoded in `quranData.ts`; all other surahs loaded on demand from alquran.cloud (free, no API key) via `quranLoader.ts`, cached in sessionStorage
- **Audio**: everyayah.com CDN (Alafasy_128kbps), no API key, auto-play next verse, prev/next controls
- **Auto-scroll**: Active verse gets `playing-verse` CSS class + scrollIntoView on play
- **Bismillah**: Shown ONCE at top of surah only — NOT before each verse. At-Tawbah (surah 9) has no Bismillah
- **Translations**: Urdu (Junagarhi) + English (Sahih International), toggle in Settings
- **60 Hadees**: In `hadeesData.ts`, filterable by topic, respects translation setting
- **Font**: Scheherazade New (Arabic), Noto Nastaliq Urdu
- **Routes**: `/`, `/surahs`, `/paras`, `/surah/:id`, `/hadees`, `/settings`

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
