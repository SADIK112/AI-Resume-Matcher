import { createClient } from '@/utils/supabase/server';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const supabase = await createClient();
    
    const { data: { user }, error } = await supabase.auth.getUser();

    if (error) {
      console.error('Error getting user:', error);
      return NextResponse.json(
        { user: null, error: error.message },
        { status: error.status || 401 }
      );
    }

    if (!user) {
      return NextResponse.json(
        { user: null },
        { status: 200 }
      );
    }

    // Get additional user data from the database if needed
    const { data: userData, error: userError } = await supabase
      .from('users')
      .select('*')
      .eq('id', user.id)
      .single();

    if (userError) {
      console.error('Error fetching user data:', userError);
      // Still return the basic user info even if we can't get the full profile
      return NextResponse.json({ 
        user: {
          id: user.id,
          email: user.email,
          ...user.user_metadata
        }
      });
    }

    return NextResponse.json({ 
      user: {
        ...user,
        ...userData
      }
    });
  } catch (error) {
    console.error('Unexpected error in user route:', error);
    return NextResponse.json(
      { user: null, error: 'An unexpected error occurred' },
      { status: 500 }
    );
  }
}
