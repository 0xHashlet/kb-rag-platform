import { Injectable } from "@nestjs/common";
import { CreateDepartmentDto } from "./dto/create-department.dto";
import { DepartmentNode } from "./types/department-node.type";

@Injectable()
export class DepartmentsService {
  list(): DepartmentNode[] {
    // 部门树会参与知识库授权和文档 ACL，返回结构保留 parentId 便于后续递归授权。
    return [{ id: "dept_demo", name: "总部", parentId: null, userCount: 8 }];
  }

  create(dto: CreateDepartmentDto) {
    return { id: "dept_new", ...dto };
  }
}
