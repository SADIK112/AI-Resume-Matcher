export interface ResumeAnalysis {
  matchScore: number;
  strengths: string[];
  gaps: string[];
  keySkills: string[];
  experience: string;
  recommendation: string;
  overallAssessment: string;
}

export interface AnalysisResult {
  fileName: string;
  analysis: ResumeAnalysis;
  resumeText: string;
  rank?: number;
  error?: string;
}

export interface AnalysisResponse {
  success: boolean;
  totalResumes: number;
  processedSuccessfully: number;
  errors: number;
  results: AnalysisResult[];
  topCandidate: AnalysisResult | null;
}

export interface FileWithPreview extends File {
  preview?: string;
}
