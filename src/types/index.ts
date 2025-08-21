export interface QAResult {
  question: string;
  answer: string;
}

export interface AnalysisResult {
  questions: QAResult[];
  summary: string;
}