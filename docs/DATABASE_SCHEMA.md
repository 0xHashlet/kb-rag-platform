# 数据库模型

## 权限与组织

- `User`：用户基础信息、租户、部门、状态。
- `Role`：租户内角色。
- `Permission`：权限点。
- `Department`：部门树。
- `UserRole`：用户角色关系。
- `RolePermission`：角色权限关系。

## 知识库与文档

- `KnowledgeBase`：知识库元数据、状态和可见性。
- `KnowledgeBaseMember`：知识库授权到用户、角色或部门。
- `Document`：文档主记录，包含状态、存储路径、当前版本。
- `DocumentVersion`：文档版本、hash、解析状态。
- `DocumentAcl`：文档级 ACL。
- `DocumentChunk`：chunk 内容、页码、章节、metadata 和索引状态。
- `ChunkEmbedding`：embedding 维度、provider、vectorId 或向量字段预留。
- `IngestionJob`：异步任务状态、错误信息、重试次数、耗时。

## 问答与检索日志

- `ChatSession`：会话归属、知识库范围。
- `ChatMessage`：问题、回答、模型、token、耗时和状态。
- `RetrievalLog`：query、召回 chunk、分数、耗时、过滤原因。
- `Citation`：回答引用，关联 message、document、chunk。
- `Feedback`：点赞、点踩、文本反馈。

## 评测与成本

- `EvalDataset`、`EvalQuestion`：标准问题、期望答案、期望引用。
- `EvalRun`、`EvalResult`：评测运行和指标结果。
- `ModelProvider`、`ModelConfig`：模型供应商和模型配置。
- `UsageLog`：模型、输入 token、输出 token、成本、调用来源。

第一版 Prisma schema 位于 `packages/database/prisma/schema.prisma`。
