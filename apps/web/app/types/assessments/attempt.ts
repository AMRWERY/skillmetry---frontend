export interface Attempt {
  startedAt: number;
  answers: Record<string, string[]>;
  flagged: string[];
  submittedAt?: number;
}

export interface PracticalTask {
  id: string;
  title: string;
  brief: string;
  dueOn: string;
  requirements: string[];
}

export interface TaskSubmission {
  repositoryUrl: string;
  previewUrl: string;
  notes: string;
  submittedOn: string;
}
