import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
// import { AuthProvider } from '@/contexts/AuthContext';
import AppLayout from '@/components/layout/AppLayout';
import './globals.css';

export const metadata = {
  title: 'Resume Matcher',
  description: 'AI-powered resume matching tool',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable} antialiased`}>
      <body className="min-h-screen bg-gray-50">
        {/* <AuthProvider> */}
          <AppLayout>
            {children}
          </AppLayout>
        {/* </AuthProvider> */}
      </body>
    </html>
  );
}
