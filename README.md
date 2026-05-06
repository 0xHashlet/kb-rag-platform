# 企业生产级知识库问答系统

本项目定位为企业生产级知识库问答系统。系统围绕多知识库管理、权限感知检索、RAG 引用溯源、管理后台、问答日志、反馈、评测、模型网关和成本统计构建。

## 当前阶段

第一阶段：项目脚手架 + 架构文档 + 数据模型 + 基础服务骨架。

已规划的工作区：

- `apps/web`：React + TypeScript + Vite + Ant Design 前端骨架
- `apps/api`：NestJS API 服务骨架
- `packages/database`：Prisma schema 与数据库客户端出口
- `packages/shared`：跨端共享类型、枚举与 DTO 基础定义
- `packages/config`：统一配置读取与运行时配置类型
- `docs`：架构、路线图、验收、API、RAG、权限、数据库、部署、评测文档

## 本地开发

```bash
pnpm install
pnpm db:generate
pnpm dev
```

## 验证

```bash
pnpm lint
pnpm typecheck
```

## 架构原则

- 权限过滤必须发生在检索前，禁止无权限 chunk 进入 LLM 上下文。
- 业务模块禁止直接调用具体模型 SDK，统一通过 LLM Gateway。
- 回答必须携带引用来源，至少包含 `documentId`、`documentTitle`、`chunkId`。
- 文档处理必须异步化，并保留任务状态、错误信息和重试次数。
- 问答日志、反馈、评测和成本统计是主线能力，不是后续可选项。
