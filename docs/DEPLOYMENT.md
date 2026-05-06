# 部署说明

## 本地开发

1. 安装 Node.js 22 和 pnpm。
2. 复制环境变量：

```bash
cp .env.example .env
```

3. 安装依赖并生成 Prisma Client：

```bash
pnpm install
pnpm db:generate
```

4. 启动开发服务：

```bash
pnpm dev
```

## Docker Compose

第一阶段提供基础编排：

- `postgres`：PostgreSQL + pgvector
- `redis`：Redis
- `api`：NestJS API 开发服务
- `web`：Vite Web 开发服务

启动：

```bash
docker compose up --build
```

## 生产化待补充

- API/Web 多阶段构建镜像。
- 数据库 migration 发布流程。
- 文件存储切换到 MinIO/S3/OSS。
- 日志采集、指标监控和告警。
- HTTPS、反向代理和密钥管理。
