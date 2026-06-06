import SkeletonCard from '@/components/ui/SkeletonCard'

export default function Loading() {
  return (
    <div className="flex h-screen overflow-hidden bg-[#080b10]">
      {/* Sidebar skeleton */}
      <div className="hidden md:flex w-[220px] shrink-0 bg-[#0e1117] border-r border-white/[0.05] flex-col p-4 gap-3">
        <div className="skeleton h-8 w-24 rounded-lg mb-4" />
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="skeleton h-9 w-full rounded-lg" />
        ))}
      </div>

      {/* Main skeleton */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="h-[65px] border-b border-white/[0.05] px-5 flex items-center justify-between">
          <div className="flex flex-col gap-2">
            <div className="skeleton h-3 w-20 rounded-full" />
            <div className="skeleton h-2.5 w-32 rounded-full" />
          </div>
          <div className="skeleton h-8 w-8 rounded-full" />
        </div>

        <div className="flex-1 p-4 grid gap-3 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 auto-rows-[minmax(160px,auto)]">
          <SkeletonCard wide />
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard wide />
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
        </div>
      </div>
    </div>
  )
}
