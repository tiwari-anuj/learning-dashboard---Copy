import SkeletonCard from '../ui/SkeletonCard'

export default function CoursesSkeleton() {
  return (
    <>
      {Array.from({ length: 4 }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </>
  )
}
