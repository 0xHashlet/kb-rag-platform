import { Injectable } from "@nestjs/common";
import { UsageLogSummary } from "./types/usage-log-summary.type";

@Injectable()
export class UsageLogsService {
  list(): UsageLogSummary[] {
    // 成本统计必须按模型、调用来源和租户沉淀，后续可直接支持预算和报表。
    return [{ id: "usage_1", source: "chat", model: "mock-chat", inputTokens: 1200, outputTokens: 320, cost: 0 }];
  }
}
