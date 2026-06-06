import { getCourses, FALLBACK_COURSES } from '@/lib/supabase'
import CourseCard from './CourseCard'
import ErrorTile from '../ui/ErrorTile'

// This is a Server Component — runs on the server, fetches from Supabase
export default async function CoursesSection() {
  const useFallback = !process.env.NEXT_PUBLIC_SUPABASE_URL

  let courses = FALLBACK_COURSES
  let fetchError: string | null = null

  if (!useFallback) {
    const { data, error } = await getCourses()
    if (error || !data) {
      fetchError = error ?? 'Unknown error'
    } else {
      courses = data
    }
  }

  if (fetchError) {
    return <ErrorTile message={fetchError} />
  }

  return (
    <>
      {courses.map((course) => (
        <CourseCard key={course.id} course={course} />
      ))}
    </>
  )
}
