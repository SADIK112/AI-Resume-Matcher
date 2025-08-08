import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

export async function updateSession(request: NextRequest) {
  let response = NextResponse.next({
    request: {
      headers: request.headers,
    },
  })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet) {
          // Update request cookies
          cookiesToSet.forEach(({ name, value, options }) => {
            request.cookies.set({
              name,
              value,
              ...options
            })
          })
          
          // Create a new response
          response = NextResponse.next({
            request: {
              headers: request.headers,
            },
          })
          
          // Set cookies on the response
          cookiesToSet.forEach(({ name, value, options }) => {
            response.cookies.set({
              name,
              value,
              ...options
            })
          })
        },
      },
    }
  )

  // Refresh session if expired - required for Server Components
  const { data: { session } } = await supabase.auth.getSession()
  
  // Handle protected routes
  const { pathname } = request.nextUrl
  const isAuthPage = pathname.startsWith('/auth')
  const isApiRoute = pathname.startsWith('/api')
  
  // Redirect unauthenticated users away from protected routes
  // if (!session && !isAuthPage && !isApiRoute) {
  //   const redirectUrl = new URL('/auth/signin', request.url)
  //   redirectUrl.searchParams.set('redirectedFrom', pathname)
  //   return NextResponse.redirect(redirectUrl)
  // }
  
  // // Redirect authenticated users away from auth pages
  // if (session && isAuthPage && pathname !== '/auth/signout') {
  //   return NextResponse.redirect(new URL('/dashboard', request.url))
  // }
  
  return response
}
