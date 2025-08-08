import { OpenAI } from 'openai';

export interface ResumeAnalysis {
  matchScore: number;
  strengths: string[];
  gaps: string[];
  keySkills: string[];
  experience: string;
  recommendation: string;
  overallAssessment: string;
}

const openai = new OpenAI({
  baseURL: process.env.HF_API_URL,
  apiKey: process.env.HF_API_KEY,
});

export async function analyzeResumeWithAI(resumeText: string, jobRequirements: string): Promise<ResumeAnalysis> {
  try {
    const prompt = `
      Please analyze the following resume against the job requirements and provide a detailed assessment.

      Job Requirements:
      ${jobRequirements}

      Resume Content:
      ${resumeText}

      Please provide your analysis in the following JSON format:
      {
        "matchScore": [0-100],
        "strengths": ["list of matching strengths"],
        "gaps": ["list of missing requirements"],
        "keySkills": ["extracted relevant skills"],
        "experience": "relevant experience summary",
        "recommendation": "detailed recommendation",
        "overallAssessment": "brief overall assessment"
      }
    `;
    console.log("Starting Analysis ----------------------->");
    const response = await openai.chat.completions.create({
      model: "openai/gpt-oss-120b:groq",
      messages: [
        {
          role: "system",
          content:
            "You are an expert HR recruiter and resume analyzer. Provide detailed, objective analysis of resumes against job requirements.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
    });

    const content = response.choices[0]?.message?.content;
    if (!content) {
      throw new Error('No content received from the AI model');
    }
    
    // Remove markdown code blocks if present and parse the cleaned JSON content
    const cleanedContent = content.replace(/^```(?:json)?\s*|\s*```$/g, '').trim();
    const result = JSON.parse(cleanedContent) as ResumeAnalysis;
    
    return result;
  } catch (error) {
    console.error("Error analyzing resume with AI:", error);
    throw new Error('Failed to analyze resume with AI');
  }
}
