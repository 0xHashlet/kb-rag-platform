export interface ModelConfigSummary {
  id: string;
  provider: string;
  model: string;
  kind: "chat" | "embedding" | "rerank";
  isDefault: boolean;
}
