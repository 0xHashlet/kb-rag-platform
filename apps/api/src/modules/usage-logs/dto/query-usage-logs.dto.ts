export class QueryUsageLogsDto {
  source?: "chat" | "embedding" | "rerank" | "evaluation";
  modelConfigId?: string;
  from?: string;
  to?: string;
}
