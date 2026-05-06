# API 草案

所有 API 默认要求 JWT；公开接口仅限登录和健康检查。管理端接口还需要 RBAC 权限。

## Auth

- `POST /auth/login`：登录，返回 accessToken 和用户信息。
- `GET /auth/me`：获取当前用户、角色、部门和租户信息。

## Users / Roles / Departments

- `GET /users`、`POST /users`、`PATCH /users/:id`、`DELETE /users/:id`
- `GET /roles`、`POST /roles`、`PATCH /roles/:id`
- `GET /permissions`：权限点列表。
- `GET /departments`、`POST /departments`、`PATCH /departments/:id`

## Knowledge Bases

- `GET /knowledge-bases`：按权限返回可见知识库。
- `POST /knowledge-bases`：创建知识库。
- `PATCH /knowledge-bases/:id`：更新知识库。
- `PUT /knowledge-bases/:id/members`：配置角色、部门、用户访问权限。

## Documents

- `GET /documents?knowledgeBaseId=`：文档列表。
- `POST /documents/upload`：上传文档并创建 ingestion job。
- `GET /documents/:id`：文档详情和版本信息。
- `PUT /documents/:id/acl`：配置文档 ACL。

## Ingestion Jobs

- `GET /ingestion-jobs`：索引任务列表。
- `GET /ingestion-jobs/:id`：任务详情。
- `POST /ingestion-jobs/:id/retry`：失败任务重试。

## Retrieval

- `POST /retrieval/search`：检索调试接口，输入 query、knowledgeBaseIds、topK，返回权限过滤后的 chunks 和分数。

## Chat

- `GET /chat/sessions`：会话列表。
- `POST /chat/sessions`：创建会话。
- `POST /chat/sessions/:id/messages`：发送问题。
- `GET /chat/sessions/:id/stream`：SSE 流式回答。

## Feedback

- `POST /feedback`：提交点赞、点踩或问题反馈。
- `GET /feedback`：后台查询反馈。

## Evaluation

- `GET /evaluation/datasets`、`POST /evaluation/datasets`
- `POST /evaluation/runs`：运行评测。
- `GET /evaluation/runs/:id/results`：查看评测结果。

## Model Config

- `GET /model-config/providers`
- `POST /model-config/providers`
- `GET /model-config/configs`
- `POST /model-config/configs`

## Usage Logs

- `GET /usage-logs`：按租户、用户、模型、时间范围查看 token 和成本统计。
