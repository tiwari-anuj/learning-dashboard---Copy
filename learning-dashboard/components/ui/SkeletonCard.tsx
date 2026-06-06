export default function SkeletonCard({ wide = false }: { wide?: boolean }) {
  return (
    <div
      className={`
        rounded-2xl bg-[#111520] border border-white/[0.05] p-5
        flex flex-col gap-4 min-h-[160px]
        ${wide ? 'sm:col-span-2' : ''}
      `}
      aria-hidden="true"
    >
      {/* Icon skeleton */}
      <div className="skeleton w-10 h-10 rounded-xl" />
      {/* Text lines */}
      <div className="flex flex-col gap-2 flex-1">
        <div className="skeleton h-3 rounded-full w-3/4" />
        <div className="skeleton h-3 rounded-full w-1/2" />
      </div>
      {/* Progress skeleton */}
      <div>
        <div className="flex justify-between mb-2">
          <div className="skeleton h-2.5 rounded-full w-16" />
          <div className="skeleton h-2.5 rounded-full w-8" />
        </div>
        <div className="skeleton h-1 rounded-full w-full" />
      </div>
    </div>
  )
}
