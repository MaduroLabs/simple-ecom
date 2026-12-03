FROM node:20-alpine AS builder

WORKDIR /app
RUN corepack enable

# Build with the repository root as the Docker context:
# docker build -f apps/api/Dockerfile .
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY apps/api/package.json apps/api/package.json
RUN pnpm install --frozen-lockfile --filter @secom/api...

COPY apps/api apps/api
RUN pnpm --filter @secom/api run build
RUN pnpm --filter @secom/api deploy --prod /out

FROM node:20-alpine AS runner

WORKDIR /app
ENV NODE_ENV=production

COPY --from=builder /out/node_modules ./node_modules
COPY --from=builder /out/package.json ./package.json
COPY --from=builder /app/apps/api/dist ./dist

EXPOSE 3333
CMD ["node", "dist/main.js"]
