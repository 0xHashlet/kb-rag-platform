import { Injectable } from "@nestjs/common";
import { CreateUserDto } from "./dto/create-user.dto";
import { UserSummary } from "./types/user-summary.type";

@Injectable()
export class UsersService {
  list(): UserSummary[] {
    // 用户列表必须带 tenantId 和部门信息，后续检索权限会依赖这些字段计算可访问范围。
    return [{ id: "u_demo", tenantId: "demo-tenant", name: "演示管理员", email: "admin@example.com", departmentName: "总部" }];
  }

  create(dto: CreateUserDto) {
    return { id: "u_new", ...dto };
  }
}
