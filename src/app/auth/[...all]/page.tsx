'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function AuthCatchAll() {
  const router = useRouter();

  useEffect(() => {
    // Redirect to the sign-in page
    router.replace('/auth/signin');
  }, [router]);

  return null;
}
