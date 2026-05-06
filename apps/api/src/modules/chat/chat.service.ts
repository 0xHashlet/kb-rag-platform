import { Injectable } from "@nestjs/common";
import { CreateChatMessageDto } from "./dto/create-chat-message.dto";
import { ChatSessionSummary } from "./types/chat-session-summary.type";

@Injectable()
export class ChatService {
  sessions(): ChatSessionSummary[] {
    return [{ id: "session_1", title: "员工制度咨询", knowledgeBaseName: "制度知识库", messageCount: 6 }];
  }

  createMessage(sessionId: string, dto: CreateChatMessageDto) {
    // 问答编排后续必须调用 Retrieval 和 LLM Gateway，不能在这里直接散落具体模型 SDK。
    return { sessionId, question: dto.question, status: "pending", answer: null, citations: [] };
  }
}
