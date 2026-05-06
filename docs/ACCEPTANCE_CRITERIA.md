# 验收标准

## 第一阶段：脚手架与骨架

- 根目录存在 pnpm workspace、README、`.env.example`、Docker Compose。
- `docs/` 包含架构、路线图、验收、API、RAG、权限、数据库、部署和评测文档。
- `packages/database` 存在 Prisma schema，覆盖权限、文档、RAG、日志、评测和成本统计模型。
- `apps/api` 存在 NestJS 模块骨架，模块边界覆盖 auth、users、roles、departments、permissions、knowledge-bases、documents、ingestion、retrieval、chat、llm-gateway、feedback、evaluation、usage-logs。
- `apps/web` 存在 React + Ant Design 页面骨架，包含用户端和管理后台核心页面。

## MVP 阶段

- 可以登录并获取 JWT。
- 可以创建知识库并配置基础权限。
- 可以上传文档，创建异步 ingestion job。
- 可以完成 mock 解析、chunk、mock embedding 和 mock 索引。
- 可以提问并返回带引用来源的 mock 答案。
- 可以查看问答日志和索引任务状态。

## 企业级增强阶段

- 支持 PostgreSQL + pgvector。
- 支持 Redis + BullMQ。
- 支持真实 embedding provider 和 chat provider。
- 支持 hybrid search、权限感知检索、文档版本、索引失败重试、评测集和成本统计。

## 生产可演示阶段

- 有完整 README、架构图、演示账号、示例知识库数据、完整后台。
- 有问答引用溯源、权限隔离演示、评测报告演示和部署文档。
- `lint`、`typecheck`、`test` 通过。
