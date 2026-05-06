# 系统架构

## 目标定位

本系统是企业生产级知识库问答平台，核心不是“上传文件后问答”，而是围绕多知识库、权限感知检索、引用溯源、后台治理、评测和成本统计构建可演进架构。

## 总体架构

```mermaid
flowchart LR
  Web["Web 用户端 / Admin 管理后台"] --> API["API 服务"]
  API --> Auth["JWT + RBAC 权限"]
  API --> Chat["Chat Orchestration"]
  API --> Ingestion["Ingestion 文档处理"]
  API --> Evaluation["Evaluation 评测"]
  Chat --> Retrieval["Retrieval 检索服务"]
  Chat --> Gateway["LLM Gateway"]
  Retrieval --> PG["PostgreSQL full-text"]
  Retrieval --> Vector["Vector Store 抽象 / pgvector"]
  Ingestion --> Storage["File Storage 抽象"]
  Ingestion --> Gateway
  API --> Redis["Redis / BullMQ"]
  API --> DB["PostgreSQL / Prisma"]
  Evaluation --> Retrieval
  Evaluation --> Chat
```

## 模块说明

- Web 用户端：登录、知识库选择、问答、SSE 流式输出、历史会话、引用查看和反馈。
- Admin 管理后台：用户、角色、部门、知识库、文档、权限、索引任务、问答日志、反馈、评测、模型配置和成本统计。
- API 服务：统一暴露 REST/SSE API，负责认证、RBAC、业务编排和后端最终权限校验。
- Ingestion 文档处理服务：文档上传后创建异步任务，执行解析、清洗、切分、embedding、索引写入、状态追踪和失败重试。
- Retrieval 检索服务：负责 Query Rewrite、知识库路由、权限过滤、关键词检索、向量检索、融合、Rerank 预留和引用来源生成。
- Chat Orchestration：负责多轮上下文、检索调用、Prompt 构建、LLM Gateway 调用、SSE 输出、引用合并、拒答、日志和 token 成本记录。
- LLM Gateway：统一模型调用入口，支持 mock provider、chat model、embedding model、限流、错误重试和成本统计。
- Evaluation 评测系统：维护标准问题集、期望答案、期望引用，运行评测并输出 Recall@K、Citation Accuracy、Answer Relevance 和人工评分。
- PostgreSQL：承载业务数据、权限数据、日志数据，并预留 full-text search 与 pgvector 能力。
- Redis：承载 BullMQ 队列、任务调度、限流计数和短期缓存。
- Vector Store 抽象：第一阶段预留 pgvector，后续可切换 Milvus/Qdrant。
- File Storage 抽象：第一阶段本地存储，后续可切换 MinIO/S3/OSS。

## 关键约束

- 检索前必须完成权限过滤，禁止无权限 chunk 进入 LLM 上下文。
- 业务模块不得直接调用模型 SDK，必须通过 LLM Gateway。
- 所有回答必须携带引用来源；无依据时必须拒答。
- 文档处理必须异步化，必须记录任务状态、错误信息和重试次数。
- 日志、反馈、评测、成本统计是平台主线能力。
