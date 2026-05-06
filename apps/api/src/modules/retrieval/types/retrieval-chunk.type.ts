export interface RetrievalChunk {
  chunkId: string;
  documentId: string;
  documentTitle: string;
  score: number;
  content: string;
  page?: number;
  sectionTitle?: string;
}
