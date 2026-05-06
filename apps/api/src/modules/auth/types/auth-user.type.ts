export interface AuthUser {
  id: string;
  tenantId: string;
  email: string;
  name: string;
  roleCodes: string[];
  departmentId?: string;
}
