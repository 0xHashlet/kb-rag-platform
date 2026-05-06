import { Injectable } from "@nestjs/common";
import { LoginDto } from "./dto/login.dto";
import { AuthUser } from "./types/auth-user.type";

@Injectable()
export class AuthService {
  login(dto: LoginDto) {
    // 第一阶段仅返回 mock token；后续必须接入密码校验、JWT 签发和 RBAC 权限载荷。
    return {
      accessToken: "mock-access-token",
      user: { id: "u_demo", tenantId: "demo-tenant", email: dto.email, name: "演示用户" }
    };
  }

  me(): AuthUser {
    // me 接口后续要作为权限感知检索的身份入口，必须包含 tenant、角色和部门信息。
    return {
      id: "u_demo",
      tenantId: "demo-tenant",
      email: "admin@example.com",
      name: "演示管理员",
      roleCodes: ["admin"],
      departmentId: "dept_demo"
    };
  }
}
