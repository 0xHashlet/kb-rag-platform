import { Injectable } from "@nestjs/common";
import { CreateKnowledgeBaseDto } from "./dto/create-knowledge-base.dto";
import { UpdateKnowledgeBaseMembersDto } from "./dto/update-knowledge-base-members.dto";
import { KnowledgeBaseSummary } from "./types/knowledge-base-summary.type";

@Injectable()
export class KnowledgeBasesService {
  listVisible(): KnowledgeBaseSummary[] {
    // 知识库列表必须按用户权限返回，后续这里会接入 KnowledgeBaseMember 与 RBAC 过滤。
    return [{ id: "kb_policy", name: "制度知识库", status: "active", documentCount: 12, memberCount: 5 }];
  }

  create(dto: CreateKnowledgeBaseDto) {
    return { id: "kb_new", status: "draft", ...dto };
  }

  updateMembers(id: string, dto: UpdateKnowledgeBaseMembersDto) {
    return { id, ...dto };
  }
}
