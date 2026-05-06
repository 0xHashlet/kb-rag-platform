import { Body, Controller, Get, Param, Post } from "@nestjs/common";
import { CreateChatMessageDto } from "./dto/create-chat-message.dto";
import { ChatService } from "./chat.service";

@Controller("chat")
export class ChatController {
  constructor(private readonly chatService: ChatService) {}

  @Get("sessions")
  sessions() {
    return this.chatService.sessions();
  }

  @Post("sessions/:id/messages")
  createMessage(@Param("id") sessionId: string, @Body() dto: CreateChatMessageDto) {
    return this.chatService.createMessage(sessionId, dto);
  }
}
