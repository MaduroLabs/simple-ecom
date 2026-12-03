# SEcom monorepo

SEcom is a pnpm workspace containing the two applications migrated into this repository:

- `apps/web` — React, TypeScript, and Vite frontend (`@secom/web`).
- `apps/api` — NestJS, REST, WebSocket, and Mongoose backend (`@secom/api`).

## Requirements

- Node.js 20 or newer (Node 22 is used for local development).
- pnpm `12.16.1`, pinned by the root `package.json`.
- MongoDB for local API work. Use only the isolated `secom_dev` database.

Corepack can activate the pinned package manager:

```bash
corepack enable
corepack prepare pnpm@12.16.1 --activate
```

The root `pnpm-lock.yaml` is the only dependency lockfile. Workspace packages live under `apps/*`; future shared packages may be added under `packages/*` without introducing a second package manager or lockfile.

## Install and configure

Run from the repository root:

```bash
pnpm install
cp apps/api/.env.example apps/api/.env
cp apps/web/.env.example apps/web/.env
```

The copy commands are only for a new local checkout. Do not overwrite an existing ignored `.env`. Set a fresh local `JWT_SECRET`; never use a placeholder or a production credential. The documented development configuration uses:

- `DATABASE_URL=mongodb://127.0.0.1:27017`
- `DB_NAME=secom_dev`
- `ALLOW_ORIGIN=http://localhost:8386`
- `VITE_BACKEND_URL=http://localhost:3333/api`

Optional integrations are inactive when their credentials are blank. Do not configure production databases or credentials in local files.

## Development

All commands below run from the repository root:

```bash
pnpm dev       # run web and API concurrently
pnpm dev:web   # web only, normally http://localhost:8386
pnpm dev:api   # API only, normally http://localhost:3333
```

Independent execution is still supported from either app directory with `pnpm run dev` or `pnpm run build`.

## Build, lint, and regression checks

```bash
pnpm build
pnpm build:web
pnpm build:api
pnpm lint
pnpm test
```

`pnpm test` runs the inherited API regression scripts after an API build. The checks use only local/test data and require the API's isolated development environment where applicable.

## Docker

Dockerfiles are workspace-aware and expect the repository root as the build context:

```bash
docker build -f apps/api/Dockerfile .
docker build -f apps/api/Dockerfile.dev .
```

Provide runtime environment values with Docker's environment mechanisms; local `.env` files are not copied into images.

## CI conventions

Both GitHub Actions workflows use the pinned pnpm version, cache the root lockfile, install with `--frozen-lockfile`, and run the existing web build or API build/regression checks. Dependency upgrades and pnpm migrations outside this workspace foundation are intentionally out of scope.

## Remaining technical debt

- The inherited API graph has a NestJS 10/11 peer mismatch (`@nestjs/testing` remains on 10 while runtime Nest packages remain on 11); it is documented and not upgraded in this migration.
- Existing transitive peer warnings, including the web chart/recharts relationship and Angular devkit/chokidar, remain for a later dependency-compatibility task.
- MetaModule wiring, inherited integration hardening, and historical credential rotation remain separate backlog/security work.
- No business logic, multi-tenancy, or production deployment behavior is introduced by the workspace migration.
