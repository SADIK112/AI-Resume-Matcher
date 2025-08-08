"use client";

import { useState, useRef, useEffect } from 'react';
import { useResumeAnalysis } from '@/hooks/useResumeAnalysis';
// import { useAuth } from '@/contexts/AuthContext';
import { FileText, Upload, X, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { formatBytes, isPdfFile, isDocFile } from '@/lib/file-utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';

interface FileWithPreview {
  id: string;
  file: File;
  preview: string;
  name: string;
  size: number;
  type: string;
  lastModified: number;
}

export default function Home() {
  // const { isAuthenticated } = useAuth();
  const [jobRequirements, setJobRequirements] = useState('');
  const [files, setFiles] = useState<FileWithPreview[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);
  const { analyzeResumes, isAnalyzing, error, results, topCandidate, reset } = useResumeAnalysis();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const newFiles: FileWithPreview[] = [];
      
      for (let i = 0; i < e.target.files.length; i++) {
        const file = e.target.files[i];
        const fileWithPreview: FileWithPreview = {
          id: Math.random().toString(36).substr(2, 9),
          file,
          preview: URL.createObjectURL(file),
          name: file.name,
          size: file.size,
          type: file.type,
          lastModified: file.lastModified
        };
        newFiles.push(fileWithPreview);
      }
      
      setFiles(prevFiles => [...prevFiles, ...newFiles]);
    }
  };

  // Scroll to results when topCandidate is set
  useEffect(() => {
    if (topCandidate && resultsRef.current) {
      // Small timeout to ensure the DOM has updated with the results
      const timer = setTimeout(() => {
        if (resultsRef.current) {
          resultsRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
      
      return () => clearTimeout(timer);
    }
  }, [topCandidate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (files.length === 0 || !jobRequirements.trim()) return;
    
    try {
      // Extract the actual File objects before sending to analyzeResumes
      const fileObjects = files.map(f => f.file);
      console.log({ fileObjects });
      await analyzeResumes(fileObjects, jobRequirements);
    } catch (err) {
      console.error('Error analyzing resume:', err);
    }
  };

  const handleReset = () => {
    // Clean up object URLs
    files.forEach(file => {
      if (file.preview) {
        URL.revokeObjectURL(file.preview);
      }
    });
    
    setFiles([]);
    setJobRequirements('');
    reset();
    
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  // Clean up object URLs on unmount
  useEffect(() => {
    const currentFiles = files;
    return () => {
      currentFiles.forEach(file => {
        if (file.preview) {
          URL.revokeObjectURL(file.preview);
        }
      });
    };
  }, [files]);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-foreground sm:text-4xl">Resume Matcher</h1>
            <p className="mt-3 text-lg text-muted-foreground">
              Upload resumes and job requirements to find the best candidates
            </p>
          </div>
          
          {/* {!isAuthenticated && ( */}
            <div className="mb-8 p-4 bg-teal-50 dark:bg-teal-900/20 rounded-lg text-center">
              <p className="text-sm text-teal-600 dark:text-teal-400">
                Sign up or log in to save your results and access additional features.
              </p>
            </div>
          {/* )} */}
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Resume Analysis</CardTitle>
                <CardDescription>
                  Upload resumes and job requirements to analyze candidate matches
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="job-requirements">
                    Job Requirements <span className="text-destructive">*</span>
                  </Label>
                  <Textarea
                    id="job-requirements"
                    rows={6}
                    className="min-h-[120px]"
                    placeholder="Paste job requirements, skills, and qualifications..."
                    value={jobRequirements}
                    onChange={(e) => setJobRequirements(e.target.value)}
                    required
                  />
                  <p className="text-sm text-muted-foreground">
                    Describe the job position, required skills, experience, and qualifications.
                  </p>
                </div>

                <div className="space-y-2">
                  <Label>
                    Upload Resumes <span className="text-destructive">*</span>
                  </Label>
                  <div 
                    className={cn(
                      "border-2 border-dashed rounded-lg p-6 text-center transition-colors",
                      "border-border hover:border-primary/50",
                      files.length > 0 && "border-primary/30"
                    )}
                    onDragOver={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                    }}
                    onDrop={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      if (e.dataTransfer.files.length > 0) {
                        const droppedFiles = Array.from(e.dataTransfer.files);
                        const newFiles: FileWithPreview[] = [];
                        
                        for (let i = 0; i < droppedFiles.length; i++) {
                          const file = droppedFiles[i];
                          newFiles.push({
                            id: Math.random().toString(36).substr(2, 9),
                            file,
                            preview: URL.createObjectURL(file),
                            name: file.name,
                            size: file.size,
                            type: file.type,
                            lastModified: file.lastModified
                          });
                        }
                        
                        setFiles(prevFiles => [...prevFiles, ...newFiles]);
                      }
                    }}
                  >
                    <div className="space-y-2">
                      <Upload className="mx-auto h-12 w-12 text-muted-foreground" />
                      <div className="flex items-center justify-center text-sm text-muted-foreground gap-1">
                        <Label 
                          htmlFor="file-upload"
                          className="relative cursor-pointer font-medium text-primary hover:text-primary/90"
                        >
                          Upload files
                          <Input
                            id="file-upload"
                            name="file-upload"
                            type="file"
                            className="sr-only"
                            multiple
                            accept=".pdf,.doc,.docx"
                            onChange={handleFileChange}
                            ref={fileInputRef}
                          />
                        </Label>
                        <span>or drag and drop</span>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        PDF, DOC, DOCX up to 10MB
                      </p>
                    </div>
                  </div>
                  
                  {files.length > 0 && (
                    <div className="space-y-2 mt-4">
                      <p className="text-sm font-medium">
                        Selected files ({files.length}):
                      </p>
                      <ul className="space-y-2">
                        {files.map((file) => (
                          <li
                            key={file.id}
                            className="flex items-center justify-between p-3 bg-muted/30 rounded-md"
                          >
                            <div className="flex items-center space-x-3">
                              <FileText className="h-5 w-5 text-muted-foreground" />
                              <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium text-foreground truncate">
                                  {file.name}
                                </p>
                                <p className="text-xs text-muted-foreground">
                                  {formatBytes(file.size)}
                                </p>
                              </div>
                            </div>
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon"
                              onClick={() => {
                                setFiles(prevFiles => prevFiles.filter(f => f.id !== file.id));
                                if (file.preview) {
                                  URL.revokeObjectURL(file.preview);
                                }
                              }}
                              className="h-8 w-8 text-muted-foreground hover:text-destructive"
                            >
                              <X className="h-4 w-4" />
                              <span className="sr-only">Remove file</span>
                            </Button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </CardContent>
              <CardFooter className="flex flex-col sm:flex-row-reverse sm:justify-start gap-3">
                <Button 
                  type="submit"
                  disabled={isAnalyzing || files.length === 0 || !jobRequirements.trim()}
                  className="w-full sm:w-auto"
                >
                  {isAnalyzing ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Analyzing...
                    </>
                  ) : (
                    'Analyze Resumes'
                  )}
                </Button>
                
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleReset}
                  disabled={isAnalyzing}
                  className="w-full sm:w-auto"
                >
                  Reset
                </Button>
              </CardFooter>
            </Card>
          </form>

          {error && (
            <Card className="border-destructive/20 bg-destructive/5">
              <CardHeader className="flex flex-row items-start space-x-3 space-y-0 pb-2">
                <AlertCircle className="h-5 w-5 mt-0.5 text-destructive" />
                <div className="space-y-1">
                  <CardTitle className="text-destructive">Error</CardTitle>
                  <CardDescription className="text-destructive/80">
                    {error}
                  </CardDescription>
                </div>
              </CardHeader>
            </Card>
          )}

          {!isAnalyzing && topCandidate && (
            <div ref={resultsRef}>
            <Card className="mt-8">
              <CardHeader>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <CardTitle>Top Candidate</CardTitle>
                    <CardDescription>{topCandidate.fileName}</CardDescription>
                  </div>
                  <div 
                    className={`px-3 py-1 rounded-full text-sm font-medium ${
                      topCandidate.analysis.matchScore >= 50 
                        ? 'bg-green-100 text-green-800' 
                        : topCandidate.analysis.matchScore >= 30 
                          ? 'bg-yellow-100 text-yellow-800' 
                          : 'bg-red-100 text-red-800'
                    }`}
                  >
                    Match: {Math.round(topCandidate.analysis.matchScore)}%
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="text-sm font-medium mb-2">Strengths</h3>
                  <ul className="space-y-2">
                    {topCandidate.analysis.strengths.map((strength: string, i: number) => (
                      <li key={i} className="flex items-start">
                        <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 mr-2 flex-shrink-0" />
                        <span>{strength}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-sm font-medium mb-2">Areas for Improvement</h3>
                  <ul className="space-y-2">
                    {topCandidate.analysis.gaps.map((gap: string, i: number) => (
                      <li key={i} className="flex items-start">
                        <AlertCircle className="h-4 w-4 text-yellow-500 mt-0.5 mr-2 flex-shrink-0" />
                        <span>{gap}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-sm font-medium mb-2">Key Skills</h3>
                  <div className="flex flex-wrap gap-2">
                    {topCandidate.analysis.keySkills?.map((skill: string, i: number) => (
                      <span key={i} className="px-2.5 py-1 bg-muted rounded-full text-xs font-medium">
                        {skill}
                      </span>
                    )) || (
                      <p className="text-sm text-muted-foreground">No skills information available</p>
                    )}
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-medium mb-2">Recommendation</h3>
                  <div className="prose prose-sm max-w-none">
                    <p>{topCandidate.analysis.recommendation}</p>
                  </div>
                </div>

                {topCandidate.analysis.overallAssessment && (
                  <div className="p-4 bg-muted/30 rounded-lg">
                    <h3 className="text-sm font-medium mb-2">Overall Assessment</h3>
                    <p className="text-sm">{topCandidate.analysis.overallAssessment}</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
          )}
        </div>
      </div>
    </div>
  );
}
