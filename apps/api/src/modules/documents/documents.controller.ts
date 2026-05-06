import { Body, Controller, Get, Post, Put, Query, Param } from "@nestjs/common";
import { UploadDocumentDto } from "./dto/upload-document.dto";
import { UpdateDocumentAclDto } from "./dto/update-document-acl.dto";
import { DocumentsService } from "./documents.service";

@Controller("documents")
export class DocumentsController {
  constructor(private readonly documentsService: DocumentsService) {}

  @Get()
  list(@Query("knowledgeBaseId") knowledgeBaseId?: string) {
    return this.documentsService.list(knowledgeBaseId);
  }

  @Post("upload")
  upload(@Body() dto: UploadDocumentDto) {
    return this.documentsService.createUpload(dto);
  }

  @Put(":id/acl")
  updateAcl(@Param("id") id: string, @Body() dto: UpdateDocumentAclDto) {
    return this.documentsService.updateAcl(id, dto);
  }
}
