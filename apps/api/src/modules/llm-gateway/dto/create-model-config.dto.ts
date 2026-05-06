export class CreateModelConfigDto {
  providerId!: string;
  model!: string;
  kind!: "chat" | "embedding" | "rerank";
}
