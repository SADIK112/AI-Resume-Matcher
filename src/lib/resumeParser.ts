import { getTextExtractor } from 'office-text-extractor';

export interface ResumeAnalysis {
  matchScore: number;
  strengths: string[];
  gaps: string[];
  keySkills: string[];
  experience: string;
  recommendation: string;
  overallAssessment: string;
}

// Universal text extractor for PDF, DOC, DOCX
export async function extractTextFromFile(buffer: Buffer, mimeType: string): Promise<string> {
  try {
    if (!buffer || buffer.length === 0) {
      throw new Error('Empty file buffer provided');
    }

    console.log(`Processing file type: ${mimeType}`);

    // Use office-text-extractor for PDF, DOC, DOCX
    if (mimeType.includes('pdf') || 
        mimeType.includes('msword') || 
        mimeType.includes('wordprocessingml')) {
      
      try {
        const extractor = getTextExtractor();
        const text = await extractor.extractText({ input: buffer, type: 'buffer' });
        
        if (!text || text.trim().length === 0) {
          throw new Error('No text content found in document');
        }
        
        return text.trim();
      } catch (error) {
        throw new Error(`Document extraction failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
      }
    }
    
    // Text files - handle directly
    else if (mimeType.includes('plain') || mimeType.includes('text')) {
      try {
        const text = buffer.toString('utf-8');
        
        if (!text || text.trim().length === 0) {
          throw new Error('No text content found in text file');
        }
        
        return text.trim();
      } catch (error) {
        throw new Error(`Text file extraction failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
      }
    }
    
    else {
      throw new Error(`Unsupported file type: ${mimeType}. Supported: PDF, Word (.doc/.docx), Text`);
    }
    
  } catch (error) {
    console.error(`Error extracting text from ${mimeType}:`, error);
    throw error;
  }
}