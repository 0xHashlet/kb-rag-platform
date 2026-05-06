export class CreateFeedbackDto {
  chatMessageId?: string;
  type!: "like" | "dislike" | "issue";
  content?: string;
}
