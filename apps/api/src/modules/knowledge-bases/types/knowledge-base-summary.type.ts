export interface KnowledgeBaseSummary {
  id: string;
  name: string;
  status: "draft" | "active" | "archived";
  documentCount: number;
  memberCount: number;
}
