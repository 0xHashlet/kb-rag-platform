import { Injectable } from "@nestjs/common";
import { CreateEvalDatasetDto } from "./dto/create-eval-dataset.dto";
import { EvalDatasetSummary } from "./types/eval-dataset-summary.type";

@Injectable()
export class EvaluationService {
  datasets(): EvalDatasetSummary[] {
    // 评测集必须包含期望引用，防止只评估答案文本而忽略 RAG 溯源准确性。
    return [{ id: "eval_policy", name: "制度问答回归集", questionCount: 24, lastRecallAtK: 0.86 }];
  }

  createDataset(dto: CreateEvalDatasetDto) {
    return { id: "eval_new", questionCount: 0, ...dto };
  }
}
