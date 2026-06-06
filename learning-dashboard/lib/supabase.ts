import { createClient } from '@supabase/supabase-js'
import type { Course } from '@/types'

// Server-side Supabase client (used in Server Components only)
export function createServerSupabaseClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  if (!supabaseUrl || !supabaseKey) {
    throw new Error('Missing Supabase environment variables')
  }

  return createClient(supabaseUrl, supabaseKey)
}

// Fetch courses from Supabase (Server Component usage)
export async function getCourses(): Promise<{ data: Course[] | null; error: string | null }> {
  try {
    const supabase = createServerSupabaseClient()
    const { data, error } = await supabase
      .from('courses')
      .select('*')
      .order('created_at', { ascending: true })

    if (error) {
      console.error('Supabase error:', error.message)
      return { data: null, error: error.message }
    }

    return { data, error: null }
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error'
    console.error('Failed to connect to Supabase:', message)
    return { data: null, error: message }
  }
}

// Fallback data if DB not configured
export const FALLBACK_COURSES: Course[] = [
  {
    id: '1',
    title: 'Advanced React Patterns',
    progress: 75,
    icon_name: 'Layers',
    created_at: new Date().toISOString(),
  },
  {
    id: '2',
    title: 'TypeScript Mastery',
    progress: 48,
    icon_name: 'Code2',
    created_at: new Date().toISOString(),
  },
  {
    id: '3',
    title: 'System Design Fundamentals',
    progress: 91,
    icon_name: 'Network',
    created_at: new Date().toISOString(),
  },
  {
    id: '4',
    title: 'CSS Architecture',
    progress: 33,
    icon_name: 'Palette',
    created_at: new Date().toISOString(),
  },
]
