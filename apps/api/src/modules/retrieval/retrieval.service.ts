import { Injectable } from "@nestjs/common";
import { SearchDto } from "./dto/search.dto";
import { RetrievalChunk } from "./types/retrieval-chunk.type";

@Injectable()
export class RetrievalService {
  search(dto: SearchDto): RetrievalChunk[] {
    // 第一阶段只返回权限过滤后的 mock chunk；真实实现必须先算 ACL，再做关键词和向量召回。
    return [
      {
        chunkId: "chunk_demo",
        documentId: "doc_policy",
        documentTitle: "员工手册.pdf",
        score: 0.92,
        content: `与“${dto.query}”相关的示例片段`
      }
    ];
  }
}
