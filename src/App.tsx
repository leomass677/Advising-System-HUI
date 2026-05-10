import { Switch, Route, Redirect } from "wouter";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { Toaster } from "@/components/ui/toaster";
import { AppProvider, useApp } from "@/lib/store";
import NotFound from "@/pages/not-found";
import AuthPage from "@/pages/auth-new";
import Dashboard from "@/pages/dashboard";
import CoursesPage from "@/pages/courses";
import ResultsPage from "@/pages/results";
import AdvisorPage from "@/pages/advisor";
import EligibilityPage from "@/pages/eligibility";
import ResourcesPage from "@/pages/resources";
import CalculatorPage from "@/pages/calculator";
import { Skeleton } from "@/components/ui/skeleton";
import LandingPage from "@/pages/LandingPage";
function AppSkeleton() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex">
      {/* Sidebar skeleton */}
      <aside className="hidden md:flex flex-col w-60 fixed h-full bg-[#1A2329] z-30">
        {/* Logo area */}
        <div className="px-4 py-3 border-b border-white/5">
          <div className="rounded-xl bg-white/10 px-3 py-2.5 h-14" />
        </div>

        {/* Nav label */}
        <div className="px-6 pt-5 pb-2">
          <Skeleton className="h-2.5 w-20 bg-white/10" />
        </div>

        {/* Nav items */}
        <div className="flex-1 px-3 space-y-1">
          {[...Array(7)].map((_, i) => (
            <div
              key={i}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl ${i === 0 ? "bg-[#379C94]/30" : ""}`}
            >
              <Skeleton className="h-7 w-7 rounded-lg bg-white/10 flex-shrink-0" />
              <Skeleton
                className={`h-3 bg-white/10 ${i === 0 ? "w-24" : i === 3 ? "w-28" : "w-20"}`}
              />
            </div>
          ))}
        </div>

        {/* User section */}
        <div className="p-3 border-t border-white/5 space-y-2">
          <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-white/5">
            <Skeleton className="h-8 w-8 rounded-full bg-white/10 flex-shrink-0" />
            <div className="flex-1 space-y-1.5">
              <Skeleton className="h-3 w-24 bg-white/10" />
              <Skeleton className="h-2.5 w-20 bg-white/10" />
            </div>
          </div>
          <Skeleton className="h-9 w-full rounded-xl bg-white/5" />
        </div>
      </aside>

      {/* Main area */}
      <div className="flex flex-col flex-1 md:ml-60">
        {/* Top header */}
        <header className="sticky top-0 z-20 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-6 py-3">
          <div className="flex items-center justify-between">
            <div className="space-y-1.5">
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-3 w-52" />
            </div>
            <Skeleton className="h-14 w-36 rounded-lg" />
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 p-6">
          <div className="max-w-7xl mx-auto space-y-7 animate-pulse">
            {/* Page header card */}
            <div className="relative rounded-2xl border border-slate-200/80 dark:border-slate-700/60 bg-white dark:bg-slate-900 p-7 overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#379C94]/40 via-teal-300/30 to-cyan-200/20" />
              <div className="flex items-center gap-4">
                <Skeleton className="h-14 w-14 rounded-xl flex-shrink-0" />
                <div className="space-y-2 flex-1">
                  <Skeleton className="h-5 w-40" />
                  <Skeleton className="h-3 w-60" />
                </div>
                <Skeleton className="h-9 w-28 rounded-xl" />
              </div>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[...Array(4)].map((_, i) => (
                <div
                  key={i}
                  className="rounded-2xl border border-slate-200/80 dark:border-slate-700/60 bg-white dark:bg-slate-900 p-5"
                >
                  <div className="flex items-center justify-between mb-4">
                    <Skeleton className="h-3 w-20" />
                    <Skeleton className="h-8 w-8 rounded-xl" />
                  </div>
                  <Skeleton className="h-8 w-16 mb-3" />
                  <Skeleton className="h-1.5 w-full rounded-full" />
                </div>
              ))}
            </div>

            {/* Content cards */}
            <div className="grid gap-4 md:grid-cols-2">
              {[...Array(2)].map((_, i) => (
                <div
                  key={i}
                  className="rounded-2xl border border-slate-200/80 dark:border-slate-700/60 bg-white dark:bg-slate-900 overflow-hidden"
                >
                  <div className="px-6 pt-5 pb-3 border-b border-slate-100 dark:border-slate-800 flex items-center gap-3">
                    <Skeleton className="h-8 w-8 rounded-lg" />
                    <Skeleton className="h-4 w-32" />
                  </div>
                  <div className="px-6 py-5 space-y-3">
                    {[...Array(4)].map((_, j) => (
                      <div
                        key={j}
                        className="flex items-center justify-between py-2.5 border-b border-slate-100 dark:border-slate-800 last:border-0"
                      >
                        <Skeleton className="h-3 w-24" />
                        <Skeleton className="h-5 w-32 rounded-md" />
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Wide card */}
            <div className="rounded-2xl border border-slate-200/80 dark:border-slate-700/60 bg-white dark:bg-slate-900 overflow-hidden">
              <div className="px-6 pt-5 pb-3 border-b border-slate-100 dark:border-slate-800 flex items-center gap-3">
                <Skeleton className="h-8 w-8 rounded-lg" />
                <Skeleton className="h-4 w-40" />
              </div>
              <div className="px-6 py-5 space-y-2">
                {[...Array(5)].map((_, i) => (
                  <Skeleton key={i} className="h-11 w-full rounded-xl" />
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

function ProtectedRoute({
  component: Component,
}: {
  component: React.ComponentType;
}) {
  const { user, isLoading } = useApp();

  if (isLoading) return <AppSkeleton />;

  if (!user) {
    return <Redirect to="/auth" />;
  }

  return <Component />;
}

function Router() {
  return (
    <Switch>
      {/* Public landing page - no authentication required */}
      <Route path="/" component={LandingPage} />

      {/* Auth page */}
      <Route path="/auth" component={AuthPage} />

      {/* Protected routes - require authentication */}

      <Route path="/dashboard">
        <ProtectedRoute component={Dashboard} />
      </Route>

      <Route path="/courses">
        <ProtectedRoute component={CoursesPage} />
      </Route>

      <Route path="/results">
        <ProtectedRoute component={ResultsPage} />
      </Route>

      <Route path="/advisor">
        <ProtectedRoute component={AdvisorPage} />
      </Route>

      <Route path="/eligibility">
        <ProtectedRoute component={EligibilityPage} />
      </Route>

      <Route path="/resources">
        <ProtectedRoute component={ResourcesPage} />
      </Route>

      <Route path="/calculator">
        <ProtectedRoute component={CalculatorPage} />
      </Route>

      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppProvider>
        <Router />
        <Toaster />
      </AppProvider>
    </QueryClientProvider>
  );
}

export default App;
