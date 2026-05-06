import { Injectable } from "@nestjs/common";
import { CreateRoleDto } from "./dto/create-role.dto";
import { RoleSummary } from "./types/role-summary.type";

@Injectable()
export class RolesService {
  list(): RoleSummary[] {
    // 角色是 RBAC 的核心载体，后续会通过 RolePermission 控制后台和检索相关操作。
    return [{ id: "role_admin", code: "admin", name: "系统管理员", permissionCount: 12 }];
  }

  create(dto: CreateRoleDto) {
    return { id: "role_new", ...dto };
  }
}
