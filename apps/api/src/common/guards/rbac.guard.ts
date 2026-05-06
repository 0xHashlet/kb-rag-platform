import { CanActivate, ExecutionContext, Injectable } from "@nestjs/common";

@Injectable()
export class RbacGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    void context;
    // 第一阶段只保留 RBAC 守卫边界；后续会在这里校验 JWT 中的角色与权限点，避免只依赖前端隐藏按钮。
    return true;
  }
}
