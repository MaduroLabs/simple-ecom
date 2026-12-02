# simple-ecom monorepo

This repository contains the two applications required for the M0.1 monorepo foundation:

- `apps/web` — the existing React, TypeScript, and Vite frontend.
- `apps/api` — the imported NestJS backend from `dncmaduro/candy-cal-be`.

Each application keeps its original package manager and lockfiles. Run builds independently from the application directory:

```bash
cd apps/web && yarn build
cd apps/api && yarn build
```

Local environment files are intentionally untracked. Copy the relevant `.env.example` to `.env` and provide local values before running either application. Production deployment workflows and inherited MyCandy infrastructure configuration are disabled for this foundation migration.
