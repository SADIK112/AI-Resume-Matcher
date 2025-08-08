import { NextResponse } from 'next/server';
import { extractTextFromFile } from '@/lib/resumeParser';
import { analyzeResumeWithAI, type ResumeAnalysis } from '@/lib/resumeAnalysis';

interface AnalysisResult {
  fileName: string;
  analysis: ResumeAnalysis;
  resumeText: string;
  rank?: number;
}

interface ErrorResult {
  fileName: string;
  error: string;
}

interface AnalysisResponse {
  success: boolean;
  totalResumes: number;
  processedSuccessfully: number;
  errors: number;
  results: (AnalysisResult | ErrorResult)[];
  topCandidate: AnalysisResult | null;
}

export async function POST(request: Request) {
  try {
    // Parse form data
    const formData = await request.formData();
    const jobRequirement = formData.get('jobRequirement') as string;
    const files = formData.getAll('resumes') as File[];

    if (!jobRequirement?.trim()) {
      return NextResponse.json(
        { error: "Job requirements are required" },
        { status: 400 }
      );
    }
  
    if (!files || files.length === 0) {
      return NextResponse.json(
        { error: "At least one resume file is required" },
        { status: 400 }
      );
    }
  
    console.log(`Processing ${files.length} resume(s) with universal extractor...`);
    const results: AnalysisResult[] = [];
    const errors: ErrorResult[] = [];
  
    for (const file of files) {
      try {
        console.log(`Processing: ${file.name} (${file.size} bytes, ${file.type})`);
        
        // Validate file size (10MB limit)
        if (file.size > 10 * 1024 * 1024) {
          return NextResponse.json(
            { error: `File too large: ${file.size} bytes (max: 10MB)` },
            { status: 400 }
          );
        }
  
        const bytes = await file.arrayBuffer();
        const buffer = Buffer.from(bytes);
  
        // Extract text using universal extractor
        const resumeText = await extractTextFromFile(buffer, file.type);
        console.log({ resumeText, jobRequirement });
        // Analyze with AI
        const analysis = await analyzeResumeWithAI(resumeText, jobRequirement);
        console.log({ analysis });
        results.push({
          fileName: file.name,
          analysis,
          resumeText: resumeText.substring(0, 1000) + (resumeText.length > 1000 ? '...' : ''),
        });
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Failed to process file';
        console.error(`Error processing file ${file.name}:`, errorMessage, error instanceof Error ? error.stack : '');
        
        // Add to errors array instead of returning immediately
        errors.push({
          fileName: file.name,
          error: errorMessage
        });
      }
    }

    // Sort results by match score
    const sortedResults = [...results].sort((a, b) => (b.analysis.matchScore || 0) - (a.analysis.matchScore || 0));

    return NextResponse.json({
      success: true,
      totalResumes: files.length,
      processedSuccessfully: sortedResults.length,
      errors: errors.length,
      results: [...sortedResults, ...errors],
      topCandidate: sortedResults.length > 0 ? sortedResults[0] : null
    });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
    console.error('Error in resume analysis:', error);
    return NextResponse.json(
      { error: 'Internal server error', details: errorMessage },
      { status: 500 }
    );
  }
}

