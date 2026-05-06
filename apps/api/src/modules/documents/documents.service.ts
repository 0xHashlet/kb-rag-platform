import { Injectable } from "@nestjs/common";
import { UploadDocumentDto } from "./dto/upload-document.dto";
import { UpdateDocumentAclDto } from "./dto/update-document-acl.dto";
import { DocumentSummary } from "./types/document-summary.type";

@Injectable()
export class DocumentsService {
  list(knowledgeBaseId?: string): DocumentSummary[] {
    void knowledgeBaseId;
    // 文档状态与 ACL 必须同时展示，避免管理后台只看到文件而看不到权限风险。
    return [{ id: "doc_policy", title: "员工手册.pdf", status: "indexed", version: 3, aclSummary: "总部可读" }];
  }

  createUpload(dto: UploadDocumentDto) {
    return { documentId: "doc_new", ingestionJobId: "job_new", status: "uploaded", ...dto };
  }

  updateAcl(id: string, dto: UpdateDocumentAclDto) {
    return { id, ...dto };
  }
}
