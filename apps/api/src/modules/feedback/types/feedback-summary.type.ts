export interface FeedbackSummary {
  id: string;
  type: "like" | "dislike" | "issue";
  messageTitle: string;
  content?: string;
}
