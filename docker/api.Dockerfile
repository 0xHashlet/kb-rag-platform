FROM node:22-alpine

WORKDIR /app
RUN corepack enable

COPY package.json pnpm-workspace.yaml tsconfig.base.json ./
COPY apps/api/package.json apps/api/package.json
COPY packages packages
COPY apps/api apps/api

RUN pnpm install --frozen-lockfile=false
RUN pnpm --filter @enterprise-knowledge-qa/database db:generate

EXPOSE 3000
CMD ["pnpm", "--filter", "@enterprise-knowledge-qa/api", "dev"]
