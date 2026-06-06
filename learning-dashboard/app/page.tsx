import { Suspense } from 'react'
import Sidebar from '@/components/sidebar/Sidebar'
import MobileNav from '@/components/sidebar/MobileNav'
import BentoGrid from '@/components/bento/BentoGrid'
import HeroTile from '@/components/bento/HeroTile'
import ActivityTile from '@/components/bento/ActivityTile'
import StatsTile from '@/components/bento/StatsTile'
import QuickActionsTile from '@/components/bento/QuickActionsTile'
import NextLessonTile from '@/components/bento/NextLessonTile'
import CoursesSection from '@/components/bento/CoursesSection'
import CoursesSkeleton from '@/components/bento/CoursesSkeleton'
import { generateActivityData, STREAK_DATA } from '@/lib/activity-data'

export default function DashboardPage() {
  const activityData = generateActivityData()

  return (
    <div className="flex h-screen overflow-hidden bg-[#080b10]">
      {/* Sidebar – desktop only */}
      <Sidebar />

      {/* Main content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <header className="shrink-0 flex items-center justify-between px-5 py-4 border-b border-white/[0.05]">
          <div>
            <h2 className="font-display font-semibold text-[#e8ecf4] text-sm">Dashboard</h2>
            <p className="text-xs text-[#8899b4]">
              {new Date().toLocaleDateString('en-US', {
                weekday: 'long',
                month: 'long',
                day: 'numeric',
              })}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#f6ad55]/10 border border-[#f6ad55]/20">
              <span className="text-xs font-semibold text-[#f6ad55]">🔥 {STREAK_DATA.current} day streak</span>
            </div>
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#f6ad55] to-[#9f7aea] flex items-center justify-center text-xs font-bold text-white">
              A
            </div>
          </div>
        </header>

        {/* Scrollable bento area */}
        <div className="flex-1 overflow-y-auto p-4 pb-24 md:pb-6">
          <BentoGrid>
            {/* Hero — spans 2 cols on md+, 2 rows on lg */}
            <HeroTile streak={STREAK_DATA} userName="Alex" />

            {/* Stats */}
            <StatsTile />

            {/* Quick Actions */}
            <QuickActionsTile />

            {/* Next Lesson */}
            <NextLessonTile />

            {/* Activity — spans 2 cols */}
            <ActivityTile data={activityData} />

            {/* Courses — server-fetched with Suspense skeleton */}
            <Suspense fallback={<CoursesSkeleton />}>
              <CoursesSection />
            </Suspense>
          </BentoGrid>
        </div>
      </main>

      {/* Mobile bottom nav */}
      <MobileNav />
    </div>
  )
}
