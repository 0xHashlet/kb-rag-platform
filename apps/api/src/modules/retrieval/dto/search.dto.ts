export class SearchDto {
  query!: string;
  knowledgeBaseIds?: string[];
  topK?: number;
}
