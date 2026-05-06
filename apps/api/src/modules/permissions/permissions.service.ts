import { Injectable } from "@nestjs/common";
import { PermissionItem } from "./types/permission-item.type";

@Injectable()
export class PermissionsService {
  list(): PermissionItem[] {
    // 权限点先集中定义，避免后续在 controller 或前端散落硬编码权限判断。
    return [
      { code: "knowledge_base:read", name: "读取知识库" },
      { code: "document:upload", name: "上传文档" },
      { code: "evaluation:run", name: "运行评测" }
    ];
  }
}
