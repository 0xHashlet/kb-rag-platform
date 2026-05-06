export interface PermissionSubject {
  userId: string;
  tenantId: string;
  roleIds: string[];
  departmentId?: string;
}

export function canAccessTenant(subject: PermissionSubject, tenantId: string): boolean {
  // 租户隔离是所有权限判断的第一道边界，后续知识库和文档 ACL 都必须建立在这个判断之后。
  return subject.tenantId === tenantId;
}
