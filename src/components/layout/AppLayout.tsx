'use client';

import { ReactNode, useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import Navbar from '../Navbar';
import { useAuth } from '@/hooks/useAuth';

interface AppLayoutProps {
  children: ReactNode;
  requireAuth?: boolean;
}

export default function AppLayout({ children, requireAuth = true }: AppLayoutProps) {
  const { user, loading, isAuthenticated } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  // // List of public routes that don't require authentication
  // const publicRoutes = ['/login', '/signup', '/forgot-password', '/auth/confirm'];
  // const isPublicRoute = publicRoutes.some(route => pathname.startsWith(route));

  // // Redirect to login if not authenticated and route requires auth
  // useEffect(() => {
  //   if (!loading && !isAuthenticated && requireAuth && !isPublicRoute) {
  //     router.push(`/login?redirectTo=${encodeURIComponent(pathname)}`);
  //   }
  // }, [loading, isAuthenticated, requireAuth, isPublicRoute, pathname, router]);

  // // Show loading state while checking auth
  // if (loading || (requireAuth && !isAuthenticated && !isPublicRoute)) {
  //   return (
  //     <div className="min-h-screen flex items-center justify-center bg-gray-50">
  //       <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-teal-400"></div>
  //     </div>
  //   );
  // }

  return (
    <div className="min-h-screen flex flex-col">
       <Navbar />
      <main className="flex-1">
        {children}
      </main>
      <footer className="bg-white border-t border-gray-200 py-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="text-center text-gray-500 text-sm">
              © {new Date().getFullYear()} Resume Matcher. All rights reserved.
            </p>
          </div>
        </footer>
    </div>
  );
}
