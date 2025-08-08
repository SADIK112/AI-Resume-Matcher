import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, Upload, FileText, BarChart2, Lightbulb, Clock } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function HowItWorks() {
  const steps = [
    {
      icon: <Upload className="h-8 w-8 text-teal-400" />,
      title: "Upload Your Resume",
      description: "Easily upload your resume in PDF or DOCX format. Our system will parse and analyze its contents."
    },
    {
      icon: <FileText className="h-8 w-8 text-teal-400" />,
      title: "Enter Job Description",
      description: "Paste the job description you're applying for. Our AI will use this to analyze how well your resume matches."
    },
    {
      icon: <BarChart2 className="h-8 w-8 text-teal-400" />,
      title: "Get Instant Analysis",
      description: "Receive a detailed analysis of how well your resume matches the job requirements, including key skills and experience."
    },
    {
      icon: <Lightbulb className="h-8 w-8 text-teal-400" />,
      title: "Personalized Recommendations",
      description: "Get actionable suggestions to improve your resume and increase your chances of landing an interview."
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto py-16 px-4 sm:py-24 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl md:text-6xl">
            <span className="block">How Resume Matcher Works</span>
            <span className="block text-teal-400">Your Path to Better Matches</span>
          </h1>
          <p className="mt-3 max-w-md mx-auto text-base text-gray-500 sm:text-lg md:mt-5 md:text-xl md:max-w-3xl">
            Get your resume to the top of the pile with our AI-powered analysis and matching technology
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-8">
            {steps.map((step, index) => (
              <div key={index} className="flex items-start space-x-6">
                <div className="flex-shrink-0 bg-teal-50 p-3 rounded-full">
                  {step.icon}
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">{step.title}</h3>
                  <p className="mt-2 text-gray-600">{step.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 bg-white rounded-xl shadow-sm p-8 text-center">
            <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-green-100 mb-4">
              <CheckCircle className="h-6 w-6 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Ready to improve your resume?</h2>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Join thousands of job seekers who have improved their resume match rate and landed their dream jobs.
            </p>
            <div className="flex justify-center space-x-4">
              <Button asChild size="lg">
                <Link href="/">
                  Try It Free
                </Link>
              </Button>
              <Button variant="outline" asChild size="lg">
                <Link href="#contact">
                  Contact Us
                </Link>
              </Button>
            </div>
          </div>

          <div className="mt-16">
            <h2 className="text-2xl font-bold text-center text-gray-900 mb-8">Frequently Asked Questions</h2>
            <div className="space-y-4">
              {[
                {
                  question: "How accurate is the resume analysis?",
                  answer: "Our AI analyzes your resume against key job requirements with high accuracy, but we always recommend reviewing the suggestions carefully."
                },
                {
                  question: "What file formats do you support?",
                  answer: "We support PDF and DOCX file formats for resume uploads."
                },
                {
                  question: "Is my data secure?",
                  answer: "Yes, we take data security seriously. Your resume and job descriptions are processed securely and never shared with third parties."
                }
              ].map((faq, index) => (
                <Card key={index} className="border border-gray-200 rounded-lg">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg">{faq.question}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">{faq.answer}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
