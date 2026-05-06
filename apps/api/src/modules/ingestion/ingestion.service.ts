import { Injectable } from "@nestjs/common";
import { IngestionJobSummary } from "./types/ingestion-job-summary.type";

@Injectable()
export class IngestionService {
  list(): IngestionJobSummary[] {
    // Ingestion 必须异步可追踪，状态、阶段、错误和重试次数都是排查生产问题的关键字段。
    return [{ id: "job_1", documentTitle: "员工手册.pdf", status: "running", stage: "embedding", retryCount: 0 }];
  }

  retry(id: string) {
    return { id, status: "retrying" };
  }
}
