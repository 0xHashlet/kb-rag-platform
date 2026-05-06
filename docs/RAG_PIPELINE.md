# RAG 链路说明

## 主链路

```mermaid
flowchart TD
  Q["用户问题"] --> Identity["用户身份和权限识别"]
  Identity --> Rewrite["Query Rewrite"]
  Rewrite --> Route["知识库路由"]
  Route --> Permission["权限过滤"]
  Permission --> Keyword["关键词检索 / PostgreSQL full-text"]
  Permission --> Vector["向量检索 / Vector Store"]
  Keyword --> Fusion["结果融合"]
  Vector --> Fusion
  Fusion --> Rerank["Rerank 预留"]
  Rerank --> Context["TopK 上下文组装"]
  Context --> Prompt["Prompt 构建"]
  Prompt --> Gateway["LLM Gateway"]
  Gateway --> Stream["SSE 流式回答"]
  Context --> Citation["引用来源"]
  Stream --> Log["问答日志 / UsageLog"]
  Citation --> Log
```

## 权限优先原则

检索服务必须先根据 `tenantId`、用户角色、部门、知识库成员关系和文档 ACL 计算可访问范围。无权限 chunk 不允许进入关键词检索结果、向量检索结果、Rerank 输入或 Prompt 上下文。

## 引用来源

引用至少包含：

- `documentId`
- `documentTitle`
- `chunkId`
- `page`
- `sectionTitle`
- `sourceUrl`

没有检索依据时，回答必须为“知识库中未找到相关依据”，并记录一次可追踪的问答日志。

## 第一阶段边界

第一阶段仅保留接口、类型和 mock 页面，不接真实 LLM，不实现完整检索链路。
