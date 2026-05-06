export interface UsageLogSummary {
  id: string;
  source: "chat" | "embedding" | "rerank" | "evaluation";
  model: string;
  inputTokens: number;
  outputTokens: number;
  cost: number;
}
