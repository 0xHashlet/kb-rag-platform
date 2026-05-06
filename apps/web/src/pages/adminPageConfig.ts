import type { ColumnsType } from "antd/es/table";

export interface AdminPageConfig {
  path: string;
  title: string;
  description: string;
  columns: ColumnsType<Record<string, unknown>>;
  data: Record<string, unknown>[];
}

export const adminPages: AdminPageConfig[] = [
  {
    path: "/admin/users",
    title: "用户管理",
    description: "维护用户、部门归属、角色和账号状态。",
    columns: [
      { title: "姓名", dataIndex: "name" },
      { title: "邮箱", dataIndex: "email" },
      { title: "部门", dataIndex: "department" },
      { title: "角色", dataIndex: "role" },
      { title: "状态", dataIndex: "status" }
    ],
    data: [{ key: "1", name: "张敏", email: "min.zhang@example.com", department: "人力资源部", role: "知识库管理员", status: "active" }]
  },
  {
    path: "/admin/roles",
    title: "角色管理",
    description: "配置后台权限点与知识库访问角色。",
    columns: [
      { title: "角色编码", dataIndex: "code" },
      { title: "角色名称", dataIndex: "name" },
      { title: "权限数量", dataIndex: "permissionCount" }
    ],
    data: [{ key: "1", code: "kb_admin", name: "知识库管理员", permissionCount: 18 }]
  },
  {
    path: "/admin/departments",
    title: "部门管理",
    description: "维护组织结构，用于知识库成员和文档 ACL 授权。",
    columns: [
      { title: "部门", dataIndex: "name" },
      { title: "上级部门", dataIndex: "parent" },
      { title: "人数", dataIndex: "userCount" }
    ],
    data: [{ key: "1", name: "研发中心", parent: "总部", userCount: 42 }]
  },
  {
    path: "/admin/knowledge-bases",
    title: "知识库管理",
    description: "管理多知识库、成员授权、文档数量和发布状态。",
    columns: [
      { title: "知识库", dataIndex: "name" },
      { title: "状态", dataIndex: "status" },
      { title: "文档数", dataIndex: "documents" },
      { title: "成员范围", dataIndex: "members" }
    ],
    data: [{ key: "1", name: "制度知识库", status: "active", documents: 36, members: "人力资源部、管理层" }]
  },
  {
    path: "/admin/documents",
    title: "文档管理",
    description: "查看文档版本、解析状态、索引状态和权限摘要。",
    columns: [
      { title: "文档", dataIndex: "title" },
      { title: "知识库", dataIndex: "knowledgeBase" },
      { title: "状态", dataIndex: "status" },
      { title: "版本", dataIndex: "version" },
      { title: "ACL", dataIndex: "acl" }
    ],
    data: [{ key: "1", title: "员工手册.pdf", knowledgeBase: "制度知识库", status: "indexed", version: "v3", acl: "总部可读" }]
  },
  {
    path: "/admin/ingestion-jobs",
    title: "索引任务",
    description: "跟踪解析、切分、embedding、索引写入、失败重试。",
    columns: [
      { title: "任务 ID", dataIndex: "id" },
      { title: "文档", dataIndex: "document" },
      { title: "任务状态", dataIndex: "status" },
      { title: "当前阶段", dataIndex: "stage" },
      { title: "重试次数", dataIndex: "retryCount" }
    ],
    data: [{ key: "1", id: "job_1001", document: "员工手册.pdf", status: "running", stage: "embedding", retryCount: 0 }]
  },
  {
    path: "/admin/permissions",
    title: "权限配置",
    description: "配置角色、部门、用户到知识库和文档的访问边界。",
    columns: [
      { title: "资源", dataIndex: "resource" },
      { title: "主体类型", dataIndex: "subjectType" },
      { title: "主体", dataIndex: "subject" },
      { title: "权限", dataIndex: "permission" }
    ],
    data: [{ key: "1", resource: "制度知识库", subjectType: "department", subject: "人力资源部", permission: "read/write" }]
  },
  {
    path: "/admin/chat-logs",
    title: "问答日志",
    description: "审计问题、回答、引用、模型、token、耗时和拒答原因。",
    columns: [
      { title: "用户", dataIndex: "user" },
      { title: "问题", dataIndex: "question" },
      { title: "引用数", dataIndex: "citationCount" },
      { title: "模型", dataIndex: "model" },
      { title: "耗时", dataIndex: "duration" }
    ],
    data: [{ key: "1", user: "张敏", question: "年假如何计算？", citationCount: 2, model: "mock-chat", duration: "820ms" }]
  },
  {
    path: "/admin/feedback",
    title: "反馈管理",
    description: "处理点赞、点踩、问题反馈和知识缺口。",
    columns: [
      { title: "类型", dataIndex: "type" },
      { title: "问题", dataIndex: "question" },
      { title: "反馈内容", dataIndex: "content" },
      { title: "状态", dataIndex: "status" }
    ],
    data: [{ key: "1", type: "dislike", question: "报销规则是什么？", content: "引用章节不准确", status: "待处理" }]
  },
  {
    path: "/admin/evaluation",
    title: "评测管理",
    description: "维护标准问题集、期望答案、期望引用和评测报告。",
    columns: [
      { title: "评测集", dataIndex: "name" },
      { title: "问题数", dataIndex: "questionCount" },
      { title: "Recall@K", dataIndex: "recall" },
      { title: "Citation Accuracy", dataIndex: "citationAccuracy" }
    ],
    data: [{ key: "1", name: "制度问答回归集", questionCount: 24, recall: "86%", citationAccuracy: "82%" }]
  },
  {
    path: "/admin/model-config",
    title: "模型配置",
    description: "统一管理 chat、embedding、rerank 模型配置，业务代码不得直接调用模型 SDK。",
    columns: [
      { title: "供应商", dataIndex: "provider" },
      { title: "模型", dataIndex: "model" },
      { title: "类型", dataIndex: "kind" },
      { title: "默认", dataIndex: "isDefault" }
    ],
    data: [{ key: "1", provider: "mock", model: "mock-chat", kind: "chat", isDefault: "是" }]
  },
  {
    path: "/admin/usage",
    title: "成本统计",
    description: "按租户、用户、知识库、模型和调用来源统计 token 与成本。",
    columns: [
      { title: "来源", dataIndex: "source" },
      { title: "模型", dataIndex: "model" },
      { title: "输入 token", dataIndex: "inputTokens" },
      { title: "输出 token", dataIndex: "outputTokens" },
      { title: "成本", dataIndex: "cost" }
    ],
    data: [{ key: "1", source: "chat", model: "mock-chat", inputTokens: 1200, outputTokens: 320, cost: "¥0.00" }]
  }
];
