export interface DepartmentNode {
  id: string;
  name: string;
  parentId: string | null;
  userCount: number;
}
