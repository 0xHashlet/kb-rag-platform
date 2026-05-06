export type DocumentLifecycleStatus =
  | "uploaded"
  | "parsing"
  | "parsed"
  | "chunking"
  | "embedding"
  | "indexed"
  | "failed"
  | "published"
  | "archived";

export interface CitationSource {
  documentId: string;
  documentTitle: string;
  chunkId: string;
  page?: number;
  sectionTitle?: string;
  sourceUrl?: string;
}

export interface TenantScopedRequest {
  // 共享请求类型统一携带 tenantId，避免各模块自己发明租户隔离字段导致权限过滤失效。
  tenantId: string;
  organizationId?: string;
}
