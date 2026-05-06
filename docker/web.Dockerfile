FROM node:22-alpine

WORKDIR /app
RUN corepack enable

COPY package.json pnpm-workspace.yaml tsconfig.base.json ./
COPY apps/web/package.json apps/web/package.json
COPY packages packages
COPY apps/web apps/web

RUN pnpm install --frozen-lockfile=false

EXPOSE 5173
CMD ["pnpm", "--filter", "@enterprise-knowledge-qa/web", "dev", "--host", "0.0.0.0"]
