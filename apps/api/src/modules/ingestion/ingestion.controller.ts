import { Controller, Get, Param, Post } from "@nestjs/common";
import { IngestionService } from "./ingestion.service";

@Controller("ingestion-jobs")
export class IngestionController {
  constructor(private readonly ingestionService: IngestionService) {}

  @Get()
  list() {
    return this.ingestionService.list();
  }

  @Post(":id/retry")
  retry(@Param("id") id: string) {
    return this.ingestionService.retry(id);
  }
}
