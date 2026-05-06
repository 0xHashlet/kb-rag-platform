import { Body, Controller, Get, Post } from "@nestjs/common";
import { CreateEvalDatasetDto } from "./dto/create-eval-dataset.dto";
import { EvaluationService } from "./evaluation.service";

@Controller("evaluation")
export class EvaluationController {
  constructor(private readonly evaluationService: EvaluationService) {}

  @Get("datasets")
  datasets() {
    return this.evaluationService.datasets();
  }

  @Post("datasets")
  createDataset(@Body() dto: CreateEvalDatasetDto) {
    return this.evaluationService.createDataset(dto);
  }
}
