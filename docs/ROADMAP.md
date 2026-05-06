# 阶段路线图

## 1. 项目脚手架

建立 pnpm workspace、NestJS API、React Web、Prisma database package、共享类型、配置包、Docker Compose 和基础文档。

## 2. 权限系统

实现用户、角色、权限、部门、租户隔离、知识库成员和文档 ACL。后端必须做最终权限校验，前端只做体验层控制。

## 3. 知识库管理

实现知识库 CRUD、成员配置、角色/部门/用户授权和管理后台列表。

## 4. 文档上传和处理

实现本地存储抽象、文档上传、版本管理、异步 ingestion job、任务状态、失败重试和文档状态流转。

## 5. 检索服务

实现关键词检索、向量检索接口、权限过滤、结果融合、Rerank 预留、TopK 上下文选择和引用来源生成。

## 6. 问答编排

实现会话管理、检索调用、Prompt 构建、LLM Gateway mock provider、SSE 流式输出、拒答策略、引用输出和问答日志。

## 7. 管理后台

完善 Dashboard、用户、角色、部门、知识库、文档、索引任务、权限、问答日志、反馈、评测、模型配置和成本统计页面。

## 8. 评测系统

实现标准问题集、期望答案、期望引用、评测运行、Recall@K、Precision@K、Citation Accuracy、Answer Relevance、人工评分和报告。

## 9. 成本统计

打通模型配置、UsageLog、token 统计、单次成本、按租户/知识库/用户维度聚合。

## 10. 部署演示

完善 Docker Compose、一键启动、示例账号、示例知识库、权限隔离演示、评测报告演示和完整 README。
