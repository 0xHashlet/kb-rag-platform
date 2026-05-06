import { Body, Controller, Get, Param, Post, Put } from "@nestjs/common";
import { CreateKnowledgeBaseDto } from "./dto/create-knowledge-base.dto";
import { UpdateKnowledgeBaseMembersDto } from "./dto/update-knowledge-base-members.dto";
import { KnowledgeBasesService } from "./knowledge-bases.service";

@Controller("knowledge-bases")
export class KnowledgeBasesController {
  constructor(private readonly knowledgeBasesService: KnowledgeBasesService) {}

  @Get()
  list() {
    return this.knowledgeBasesService.listVisible();
  }

  @Post()
  create(@Body() dto: CreateKnowledgeBaseDto) {
    return this.knowledgeBasesService.create(dto);
  }

  @Put(":id/members")
  updateMembers(@Param("id") id: string, @Body() dto: UpdateKnowledgeBaseMembersDto) {
    return this.knowledgeBasesService.updateMembers(id, dto);
  }
}
