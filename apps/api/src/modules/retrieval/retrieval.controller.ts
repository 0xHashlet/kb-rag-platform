import { Body, Controller, Post } from "@nestjs/common";
import { SearchDto } from "./dto/search.dto";
import { RetrievalService } from "./retrieval.service";

@Controller("retrieval")
export class RetrievalController {
  constructor(private readonly retrievalService: RetrievalService) {}

  @Post("search")
  search(@Body() dto: SearchDto) {
    return this.retrievalService.search(dto);
  }
}
