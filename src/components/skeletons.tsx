import { Skeleton } from "@/components/ui/skeleton";

// Shared skeleton card wrapper — matches the white card + accent bar pattern
function SkeletonCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`relative rounded-2xl border border-slate-200/80 dark:border-slate-700/60 bg-white dark:bg-slate-900 overflow-hidden ${className}`}
    >
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-slate-100 dark:bg-slate-800" />
      {children}
    </div>
  );
}

// ─── Dashboard ──────────────────────────────────────────────
export function DashboardSkeleton() {
  return (
    <div className="space-y-7 animate-pulse">
      {/* Header card */}
      <SkeletonCard className="p-7">
        <div className="flex items-center gap-4">
          <Skeleton className="h-14 w-14 rounded-xl flex-shrink-0" />
          <div className="space-y-2 flex-1">
            <Skeleton className="h-5 w-48" />
            <Skeleton className="h-3 w-64" />
          </div>
          <Skeleton className="h-9 w-28 rounded-xl" />
        </div>
      </SkeletonCard>

      {/* Portal cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {[...Array(2)].map((_, i) => (
          <SkeletonCard key={i} className="p-5">
            <div className="flex items-start justify-between mb-3">
              <Skeleton className="h-8 w-8 rounded-lg" />
              <Skeleton className="h-5 w-16 rounded-full" />
            </div>
            <Skeleton className="h-4 w-32 mb-1.5" />
            <Skeleton className="h-3 w-full mb-4" />
            <Skeleton className="h-8 w-full rounded-lg" />
          </SkeletonCard>
        ))}
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[...Array(4)].map((_, i) => (
          <SkeletonCard key={i} className="p-5">
            <div className="flex items-center justify-between mb-4">
              <Skeleton className="h-3 w-20" />
              <Skeleton className="h-8 w-8 rounded-xl" />
            </div>
            <Skeleton className="h-8 w-16 mb-3" />
            <Skeleton className="h-1.5 w-full rounded-full" />
          </SkeletonCard>
        ))}
      </div>

      {/* Bottom row */}
      <div className="grid gap-6 lg:grid-cols-2">
        {[...Array(2)].map((_, i) => (
          <SkeletonCard key={i} className="p-6">
            <Skeleton className="h-4 w-32 mb-4" />
            <div className="space-y-3">
              {[...Array(5)].map((_, j) => (
                <div
                  key={j}
                  className="flex items-center justify-between py-2 border-b border-slate-100 dark:border-slate-800"
                >
                  <Skeleton className="h-3 w-24" />
                  <Skeleton className="h-5 w-28 rounded-md" />
                </div>
              ))}
            </div>
          </SkeletonCard>
        ))}
      </div>
    </div>
  );
}

// ─── Courses ────────────────────────────────────────────────
export function CoursesSkeleton() {
  return (
    <div className="space-y-7 animate-pulse">
      {/* Header */}
      <SkeletonCard className="p-7">
        <div className="flex items-center gap-4">
          <Skeleton className="h-14 w-14 rounded-xl flex-shrink-0" />
          <div className="space-y-2">
            <Skeleton className="h-5 w-36" />
            <Skeleton className="h-3 w-52" />
          </div>
        </div>
      </SkeletonCard>

      {/* Tab bar */}
      <div className="grid grid-cols-4 gap-1 p-1 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
        {[...Array(4)].map((_, i) => (
          <Skeleton key={i} className="h-9 rounded-lg" />
        ))}
      </div>

      {/* Semester cards */}
      {[...Array(2)].map((_, i) => (
        <SkeletonCard key={i}>
          <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-slate-100 dark:bg-slate-800" />
          <div className="px-6 pt-5 pb-3">
            <div className="flex items-center gap-3">
              <Skeleton className="h-8 w-8 rounded-lg" />
              <Skeleton className="h-4 w-40" />
              <Skeleton className="h-5 w-20 rounded-full ml-auto" />
            </div>
          </div>
          <div className="px-6 pb-5 space-y-2">
            {[...Array(5)].map((_, j) => (
              <Skeleton key={j} className="h-11 w-full rounded-lg" />
            ))}
          </div>
        </SkeletonCard>
      ))}
    </div>
  );
}

// ─── Advisor ────────────────────────────────────────────────
export function AdvisorSkeleton() {
  return (
    <div className="space-y-7 animate-pulse">
      {/* Header */}
      <SkeletonCard className="p-7">
        <div className="flex items-center gap-4">
          <Skeleton className="h-14 w-14 rounded-xl flex-shrink-0" />
          <div className="space-y-2 flex-1">
            <Skeleton className="h-5 w-44" />
            <Skeleton className="h-3 w-60" />
          </div>
        </div>
      </SkeletonCard>

      {/* Stats row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[...Array(4)].map((_, i) => (
          <SkeletonCard key={i} className="p-5">
            <div className="flex items-center justify-between">
              <div className="space-y-2">
                <Skeleton className="h-3 w-16" />
                <Skeleton className="h-6 w-10" />
              </div>
              <Skeleton className="h-9 w-9 rounded-xl" />
            </div>
          </SkeletonCard>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chat panel */}
        <SkeletonCard className="lg:col-span-2 h-[640px] flex flex-col">
          {/* Chat header */}
          <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center gap-3">
            <Skeleton className="h-8 w-8 rounded-lg" />
            <div className="space-y-1.5 flex-1">
              <Skeleton className="h-3.5 w-32" />
              <Skeleton className="h-3 w-48" />
            </div>
            <Skeleton className="h-5 w-12 rounded-full" />
          </div>
          {/* Messages */}
          <div className="flex-1 px-5 py-4 space-y-4">
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className={`flex gap-2.5 ${i % 2 === 0 ? "justify-start" : "justify-end"}`}
              >
                {i % 2 === 0 && (
                  <Skeleton className="h-8 w-8 rounded-full flex-shrink-0" />
                )}
                <Skeleton
                  className={`h-10 rounded-2xl ${i % 2 === 0 ? "w-48" : "w-36"}`}
                />
                {i % 2 !== 0 && (
                  <Skeleton className="h-8 w-8 rounded-full flex-shrink-0" />
                )}
              </div>
            ))}
          </div>
          {/* Input */}
          <div className="px-5 py-4 border-t border-slate-100 dark:border-slate-800 flex gap-2">
            <Skeleton className="flex-1 h-10 rounded-xl" />
            <Skeleton className="h-10 w-10 rounded-xl" />
          </div>
        </SkeletonCard>

        {/* Sidebar */}
        <SkeletonCard className="p-5">
          <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-slate-50 dark:bg-slate-800 mb-4">
            <Skeleton className="h-9 rounded-lg" />
            <Skeleton className="h-9 rounded-lg" />
          </div>
          <div className="space-y-3">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="p-4 rounded-xl border border-slate-100 dark:border-slate-800 space-y-2"
              >
                <Skeleton className="h-3 w-24" />
                <Skeleton className="h-6 w-16" />
                <Skeleton className="h-1.5 w-full rounded-full" />
              </div>
            ))}
          </div>
        </SkeletonCard>
      </div>
    </div>
  );
}

// ─── Calculator ─────────────────────────────────────────────
export function CalculatorSkeleton() {
  return (
    <div className="space-y-7 animate-pulse">
      {/* Header */}
      <SkeletonCard className="p-7">
        <div className="flex items-center gap-4">
          <Skeleton className="h-14 w-14 rounded-xl flex-shrink-0" />
          <div className="space-y-2">
            <Skeleton className="h-5 w-36" />
            <Skeleton className="h-3 w-52" />
          </div>
        </div>
      </SkeletonCard>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[...Array(3)].map((_, i) => (
          <SkeletonCard key={i} className="p-5">
            <div className="flex items-center justify-between">
              <div className="space-y-2">
                <Skeleton className="h-3 w-16" />
                <Skeleton className="h-7 w-12" />
              </div>
              <Skeleton className="h-9 w-9 rounded-xl" />
            </div>
          </SkeletonCard>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Course input */}
        <SkeletonCard className="lg:col-span-2">
          <div className="px-6 pt-5 pb-3 border-b border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-3">
              <Skeleton className="h-8 w-8 rounded-lg" />
              <Skeleton className="h-4 w-32" />
            </div>
          </div>
          <div className="px-6 py-5 space-y-3">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="flex items-end gap-3 p-4 rounded-xl border border-slate-100 dark:border-slate-800"
              >
                <Skeleton className="h-6 w-6 rounded-full flex-shrink-0" />
                <Skeleton className="flex-1 h-9 rounded-xl" />
                <Skeleton className="w-20 h-9 rounded-xl" />
                <Skeleton className="w-24 h-9 rounded-xl" />
                <Skeleton className="h-9 w-9 rounded-xl" />
              </div>
            ))}
            <Skeleton className="h-12 w-full rounded-xl" />
          </div>
        </SkeletonCard>

        {/* GPA result */}
        <SkeletonCard className="p-6 space-y-5">
          <Skeleton className="h-3 w-24 mx-auto" />
          <Skeleton className="h-16 w-28 mx-auto rounded-xl" />
          <div className="space-y-2">
            <div className="flex justify-between">
              <Skeleton className="h-3 w-16" />
              <Skeleton className="h-3 w-8" />
            </div>
            <Skeleton className="h-1.5 w-full rounded-full" />
          </div>
          <Skeleton className="h-11 w-full rounded-xl" />
          <Skeleton className="h-9 w-full rounded-xl" />
          <div className="flex gap-2">
            <Skeleton className="flex-1 h-8 rounded-xl" />
            <Skeleton className="flex-1 h-8 rounded-xl" />
          </div>
        </SkeletonCard>
      </div>
    </div>
  );
}

// ─── Results ────────────────────────────────────────────────
export function ResultsSkeleton() {
  return (
    <div className="space-y-7 animate-pulse">
      {/* Header */}
      <SkeletonCard className="p-7">
        <div className="flex items-center gap-4">
          <Skeleton className="h-14 w-14 rounded-xl flex-shrink-0" />
          <div className="space-y-2">
            <Skeleton className="h-5 w-32" />
            <Skeleton className="h-3 w-56" />
          </div>
        </div>
      </SkeletonCard>

      {/* Tab bar */}
      <div className="grid grid-cols-4 gap-1 p-1 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
        {[...Array(4)].map((_, i) => (
          <Skeleton key={i} className="h-9 rounded-lg" />
        ))}
      </div>

      {/* Semester result cards */}
      {[...Array(2)].map((_, i) => (
        <SkeletonCard key={i}>
          <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-slate-100 dark:bg-slate-800" />
          <div className="px-6 pt-5 pb-3">
            <div className="flex items-center gap-3">
              <Skeleton className="h-8 w-8 rounded-lg" />
              <Skeleton className="h-4 w-40" />
              <Skeleton className="h-5 w-20 rounded-full ml-auto" />
            </div>
          </div>
          <div className="px-6 pb-5 space-y-2">
            {[...Array(5)].map((_, j) => (
              <div
                key={j}
                className="flex items-center gap-4 py-3 border-b border-slate-100 dark:border-slate-800"
              >
                <Skeleton className="h-4 w-20" />
                <Skeleton className="h-4 flex-1 hidden md:block" />
                <Skeleton className="h-7 w-7 rounded-full" />
                <Skeleton className="h-8 w-24 rounded-lg" />
                <Skeleton className="h-6 w-10 rounded-md" />
                <Skeleton className="h-8 w-8 rounded-lg" />
              </div>
            ))}
          </div>
        </SkeletonCard>
      ))}
    </div>
  );
}

// ─── Eligibility ────────────────────────────────────────────
export function EligibilitySkeleton() {
  return (
    <div className="space-y-7 animate-pulse">
      {/* Header */}
      <SkeletonCard className="p-7">
        <div className="flex items-center gap-4">
          <Skeleton className="h-14 w-14 rounded-xl flex-shrink-0" />
          <div className="space-y-2">
            <Skeleton className="h-5 w-44" />
            <Skeleton className="h-3 w-56" />
          </div>
        </div>
      </SkeletonCard>

      {/* Status banner */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
        <div className="flex items-start gap-4">
          <Skeleton className="h-12 w-12 rounded-xl flex-shrink-0" />
          <div className="space-y-2 flex-1">
            <Skeleton className="h-5 w-48" />
            <Skeleton className="h-3 w-72" />
          </div>
        </div>
      </div>

      {/* Requirement cards */}
      <div className="grid gap-4 md:grid-cols-3">
        {[...Array(3)].map((_, i) => (
          <SkeletonCard key={i} className="p-5">
            <div className="flex items-center justify-between mb-4">
              <Skeleton className="h-3 w-24" />
              <Skeleton className="h-8 w-8 rounded-lg" />
            </div>
            <Skeleton className="h-8 w-16 mb-3" />
            <Skeleton className="h-1.5 w-full rounded-full mb-2" />
            <Skeleton className="h-3 w-28" />
          </SkeletonCard>
        ))}
      </div>

      {/* Outstanding */}
      <SkeletonCard className="p-6 space-y-3">
        <Skeleton className="h-4 w-48" />
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            className="flex items-center justify-between py-2 border-b border-slate-100 dark:border-slate-800"
          >
            <Skeleton className="h-4 w-20" />
            <Skeleton className="h-4 w-40" />
          </div>
        ))}
      </SkeletonCard>
    </div>
  );
}

// ─── Resources ──────────────────────────────────────────────
export function ResourcesSkeleton() {
  return (
    <div className="space-y-7 animate-pulse">
      {/* Header */}
      <SkeletonCard className="p-7">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-4">
            <Skeleton className="h-14 w-14 rounded-xl flex-shrink-0" />
            <div className="space-y-2">
              <Skeleton className="h-5 w-32" />
              <Skeleton className="h-3 w-52" />
            </div>
          </div>
          <div className="flex gap-2">
            <Skeleton className="h-6 w-12 rounded-full" />
            <Skeleton className="h-6 w-16 rounded-full" />
          </div>
        </div>
      </SkeletonCard>

      {/* Resource grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {[...Array(6)].map((_, i) => (
          <SkeletonCard key={i}>
            <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-slate-100 dark:bg-slate-800" />
            <div className="px-5 pt-4 pb-2">
              <div className="flex items-center justify-between mb-3">
                <Skeleton className="h-6 w-24 rounded-md" />
                <Skeleton className="h-4 w-4" />
              </div>
              <Skeleton className="h-4 w-full mb-1" />
              <Skeleton className="h-4 w-3/4" />
            </div>
            <div className="px-5 pb-4">
              <Skeleton className="h-3 w-28 mb-3" />
              <Skeleton className="h-8 w-full rounded-lg" />
            </div>
          </SkeletonCard>
        ))}
      </div>
    </div>
  );
}
