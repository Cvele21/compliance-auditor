export type AssessmentStatus = "draft" | "completed";
export type AnswerValue = "yes" | "no" | "partial" | "na";

export interface AssessmentAnswer {
  questionId: string;
  answer: AnswerValue;
  notes?: string;
}

export interface AssessmentRecord {
  id: string;
  user_id: string;
  company_id: string | null;
  status: AssessmentStatus;
  answers: AssessmentAnswer[];
  score: number | null;
  completed_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface DocumentRecord {
  id: string;
  user_id: string;
  type: "SSP" | "POAM";
  assessment_id: string;
  generated_at: string;
  download_count: number;
  status: "draft" | "final";
}
