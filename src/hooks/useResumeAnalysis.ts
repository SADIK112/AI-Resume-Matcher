import { useState } from 'react';

interface AnalysisResult {
  fileName: string;
  analysis: {
    matchScore: number;
    strengths: string[];
    gaps: string[];
    keySkills: string[];
    experience: string;
    recommendation: string;
    overallAssessment: string;
  };
  resumeText: string;
  rank?: number;
}

interface UseResumeAnalysisReturn {
  isAnalyzing: boolean;
  error: string | null;
  results: AnalysisResult[];
  topCandidate: AnalysisResult | null;
  analyzeResumes: (files: File[], jobRequirements: string, onComplete?: () => void) => Promise<void>;
  reset: () => void;
}

export function useResumeAnalysis(): UseResumeAnalysisReturn {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [results, setResults] = useState<AnalysisResult[]>([]);
  const [topCandidate, setTopCandidate] = useState<AnalysisResult | null>(null);

  const analyzeResumes = async (files: File[], jobRequirements: string, onComplete?: () => void) => {
    if (!jobRequirements.trim()) {
      setError('Job requirements cannot be empty');
      return;
    }

    if (files.length === 0) {
      setError('Please select at least one resume');
      return;
    }

    setIsAnalyzing(true);
    setError(null);
    console.log("Calling Analyze Route", { files, jobRequirements });
    try {
      const formData = new FormData();
      formData.append('jobRequirement', jobRequirements);
      files.forEach(file => {
        formData.append('resumes', file);
      });
      console.log("Calling Analyze Route", { formData });
      const response = await fetch('/api/analyze', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to analyze resumes');
      }

      const data = await response.json();
      setResults(data.results);
      setTopCandidate(data.topCandidate);
      
      // Call the onComplete callback if provided
      if (onComplete) {
        // Use setTimeout to ensure the state is updated before scrolling
        setTimeout(() => onComplete(), 0);
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An error occurred while analyzing resumes';
      console.error('Error analyzing resumes:', errorMessage);
      setError(errorMessage);
      setResults([]);
      setTopCandidate(null);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const reset = () => {
    setResults([]);
    setTopCandidate(null);
    setError(null);
    setIsAnalyzing(false);
  };

  return {
    isAnalyzing,
    error,
    results,
    topCandidate,
    analyzeResumes,
    reset,
  };
}
