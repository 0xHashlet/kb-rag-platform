export interface IngestionJobSummary {
  id: string;
  documentTitle: string;
  status: string;
  stage: string;
  retryCount: number;
}
