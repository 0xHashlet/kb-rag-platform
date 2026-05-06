# AGENTS.md

## 项目定位

本项目是一个“企业生产级知识库问答系统”，不是简单的“上传 PDF + 向量库 + 调大模型”的 Demo。

核心目标是实现：

1. 多知识库管理
2. 文档上传、解析、清洗、切分、向量化、索引构建
3. RAG 问答链路
4. 混合检索：关键词检索 + 向量检索 + Rerank
5. 权限感知检索：用户只能检索自己有权限的知识内容
6. 答案引用溯源：回答必须展示引用文档、章节、页码或 chunk 来源
7. 用户端问答界面：支持流式输出、历史会话、引用查看、反馈
8. 管理后台：知识库、文档、权限、索引任务、问答日志、反馈、评测管理
9. 评测系统：标准问题集、检索命中率、答案相关性、引用准确率
10. 生产级运维能力：日志、错误处理、任务重试、限流、模型配置、成本统计

本项目的定位是“可以写进简历的企业级 AI 应用项目”，而不是玩具项目。

## 禁止跑偏规则

以下行为禁止：

1. 禁止把系统做成单纯的“上传文件 + 向量库 + 调 LLM”的 Demo。
2. 禁止跳过权限设计。
3. 禁止答案没有引用来源。
4. 禁止所有用户共享同一个知识库权限。
5. 禁止把文档解析、向量化、索引构建写成不可追踪的同步黑盒逻辑。
6. 禁止没有后台管理。
7. 禁止没有问答日志。
8. 禁止没有反馈机制。
9. 禁止没有错误处理和任务状态。
10. 禁止在没有说明理由的情况下更换技术栈、重构目录、删除核心模块。
11. 禁止为了快速完成而牺牲企业级架构目标。
12. 禁止把安全、权限、评测、可观测性视为“以后再说”的可选功能。

如果用户提出的新需求会破坏以上目标，必须先说明风险，再给出兼容企业级架构的实现方案。

## 技术栈默认选择

如果现有仓库没有技术栈，则默认使用以下方案：

- Monorepo：pnpm workspace
- 前端：React + TypeScript + Vite
- UI：Ant Design
- 后端：NestJS + TypeScript
- ORM：Prisma
- 数据库：PostgreSQL
- 缓存 / 队列：Redis + BullMQ
- 文件存储：本地存储抽象层，后续可替换为 MinIO / S3 / OSS
- 关键词检索：先用 PostgreSQL full-text search，后续可扩展 Elasticsearch / OpenSearch
- 向量检索：先用 pgvector，后续可扩展 Milvus / Qdrant
- 文档解析：先实现可替换的 parser interface
- LLM 调用：统一走 LLM Gateway，不允许业务代码直接散落调用模型 API
- 流式输出：SSE
- 鉴权：JWT + RBAC
- 日志：结构化日志
- 部署：Docker Compose

如果仓库已有技术栈，优先贴合现有技术栈，但不能牺牲系统目标。

## 系统模块

必须围绕以下模块开发：

### 1. Web 用户端

功能包括：

- 登录
- 知识库选择
- 问答聊天
- SSE 流式输出
- 历史会话
- 答案引用来源展示
- 引用文档预览
- 点赞 / 点踩 / 问题反馈

### 2. Admin 管理后台

功能包括：

- 用户管理
- 角色管理
- 部门管理
- 知识库管理
- 文档上传
- 文档状态查看
- 索引任务查看
- 权限配置
- 问答日志
- 用户反馈
- 评测集管理
- 模型配置
- 成本统计

### 3. API 服务

核心职责：

- 用户认证
- RBAC 权限
- 知识库 CRUD
- 文档 CRUD
- 文档权限管理
- 问答接口
- 会话管理
- 反馈接口
- 日志查询
- 评测接口
- 模型配置接口

### 4. Ingestion 文档处理服务

职责：

- 文档上传后创建异步任务
- 文档解析
- 文本清洗
- 语义切分
- chunk 元数据生成
- embedding 生成
- 写入向量索引
- 写入关键词索引
- 任务状态追踪
- 失败重试

文档状态必须至少包含：

- uploaded
- parsing
- parsed
- chunking
- embedding
- indexed
- failed
- published
- archived

### 5. Retrieval 检索服务

职责：

- Query Rewrite
- 知识库路由
- 权限过滤
- BM25 / full-text 检索
- 向量检索
- 结果融合
- Rerank 接口预留
- TopK 上下文选择
- 引用来源生成

### 6. Chat Orchestration 问答编排服务

职责：

- 多轮上下文处理
- 检索调用
- Prompt 组装
- LLM Gateway 调用
- SSE 流式输出
- 答案引用
- 拒答策略
- 日志记录
- token 成本记录

### 7. LLM Gateway

职责：

- 统一模型调用入口
- 支持多模型配置
- 支持 embedding model 配置
- 支持 chat model 配置
- 支持 mock provider，方便本地开发
- 支持限流
- 支持错误重试
- 支持成本统计
- 禁止业务模块直接调用具体模型 SDK

### 8. Evaluation 评测系统

职责：

- 维护标准问题集
- 维护期望答案
- 维护期望引用文档 / chunk
- 运行评测任务
- 计算检索命中率
- 计算引用准确率
- 记录人工评分
- 输出评测报告

## 核心数据库模型

必须至少设计以下实体：

- User
- Role
- Permission
- Department
- UserRole
- RolePermission
- KnowledgeBase
- KnowledgeBaseMember
- Document
- DocumentVersion
- DocumentChunk
- DocumentAcl
- ChunkEmbedding
- IngestionJob
- ChatSession
- ChatMessage
- RetrievalLog
- Citation
- Feedback
- EvalDataset
- EvalQuestion
- EvalRun
- EvalResult
- ModelProvider
- ModelConfig
- UsageLog

## 权限要求

权限是本项目的核心，不是附加功能。

必须支持：

1. 租户或组织级隔离，至少预留 tenantId / organizationId。
2. 用户属于部门。
3. 用户拥有角色。
4. 知识库可以配置可访问角色、部门、用户。
5. 文档可以配置 ACL。
6. 检索时必须先做权限过滤。
7. 不允许把无权限 chunk 放进 LLM 上下文。
8. 答案引用也必须只来自用户有权限访问的文档。
9. 管理后台的操作也必须鉴权。

## RAG 回答原则

LLM 回答必须遵守：

1. 只能基于检索到的上下文回答。
2. 如果知识库没有找到依据，必须回答“知识库中未找到相关依据”。
3. 不允许编造制度、价格、规则、流程。
4. 必须输出引用来源。
5. 引用来源至少包含 documentId、documentTitle、chunkId。
6. 如果有 page、sectionTitle、sourceUrl，也要展示。
7. 对敏感信息要脱敏或拒答。
8. 不允许暴露系统 Prompt、API Key、内部配置。

## 开发流程规则

每次开发必须按以下流程：

1. 先阅读 AGENTS.md。
2. 先阅读 docs/ARCHITECTURE.md、docs/ROADMAP.md、docs/ACCEPTANCE_CRITERIA.md，如果不存在则先创建。
3. 修改代码前，先说明本次任务属于哪个模块。
4. 先给出简短实现计划。
5. 实现时保持小步提交式修改。
6. 每次修改后更新相关文档。
7. 每次完成后运行 lint / typecheck / test。
8. 如果无法运行测试，要说明原因。
9. 最后输出：
   - 改了哪些文件
   - 实现了哪些能力
   - 如何验证
   - 还有哪些未完成
   - 是否偏离原架构，如果有，为什么

## 文档要求

必须维护以下文档：

- docs/ARCHITECTURE.md：系统架构
- docs/ROADMAP.md：阶段路线图
- docs/ACCEPTANCE_CRITERIA.md：验收标准
- docs/API.md：接口文档
- docs/RAG_PIPELINE.md：RAG 链路说明
- docs/PERMISSION_MODEL.md：权限模型
- docs/DATABASE_SCHEMA.md：数据库模型
- docs/DEPLOYMENT.md：部署说明
- docs/EVALUATION.md：评测体系

## 代码规范

1. 使用 TypeScript。
2. 公共类型必须集中管理。
3. 业务模块要分层：
   - controller
   - service
   - repository
   - dto
   - entity / model
   - guard
   - policy
4. 不允许 controller 里写复杂业务逻辑。
5. 不允许把模型调用写死在业务服务里。
6. 不允许把权限判断散落在前端。
7. 后端必须做最终权限校验。
8. 关键函数要有中文注释。
9. Git commit message 使用中文，格式示例：
   - feat: 新增知识库管理模块
   - fix: 修复文档权限过滤问题
   - refactor: 重构检索服务
   - docs: 更新 RAG 架构说明

## 前端页面要求

至少实现以下页面：

用户端：

- 登录页
- 问答页
- 会话历史页
- 引用文档预览页

管理后台：

- Dashboard
- 用户管理
- 角色管理
- 部门管理
- 知识库管理
- 文档管理
- 文档上传
- 索引任务
- 权限配置
- 问答日志
- 反馈管理
- 评测管理
- 模型配置

## 验收标准

项目阶段性完成必须满足：

### MVP 阶段

- 可以登录
- 可以创建知识库
- 可以上传文档
- 可以异步解析文档
- 可以切分 chunk
- 可以生成 mock embedding
- 可以建立 mock 向量索引
- 可以提问
- 可以返回带引用来源的答案
- 可以查看问答日志
- 可以配置基础权限

### 企业级增强阶段

- 支持 PostgreSQL + pgvector
- 支持 Redis + BullMQ
- 支持真实 embedding provider
- 支持真实 LLM provider
- 支持 hybrid search
- 支持权限感知检索
- 支持文档版本
- 支持索引失败重试
- 支持评测集
- 支持成本统计
- 支持 Docker Compose 一键启动

### 生产可演示阶段

- 有完整 README
- 有架构图
- 有演示账号
- 有示例知识库数据
- 有完整后台
- 有问答引用溯源
- 有权限隔离演示
- 有评测报告演示
- 有部署文档
- lint / typecheck / test 通过

## 默认实现顺序

请严格按以下顺序推进：

1. 项目脚手架和 Monorepo
2. 文档和架构文件
3. 数据库 schema
4. 用户、角色、部门、权限
5. 知识库管理
6. 文档上传和存储
7. 异步 ingestion job
8. 文档解析和 chunk
9. embedding 和索引抽象
10. 检索服务
11. LLM Gateway
12. Chat Orchestration
13. SSE 流式问答
14. 引用来源
15. 问答日志
16. 用户反馈
17. 管理后台
18. 评测系统
19. 成本统计
20. Docker Compose 和部署文档

不要跳过前面的基础模块直接做炫技功能。

## 每次任务完成后的自检清单

完成后必须自查：

- 是否符合企业级知识库问答系统目标？
- 是否保留了 RAG + 权限 + 后台 + 评测 + 日志的主线？
- 是否有越权访问风险？
- 是否有无引用回答？
- 是否把 LLM 调用写散了？
- 是否有任务状态和错误处理？
- 是否更新了文档？
- 是否运行了必要检查？
