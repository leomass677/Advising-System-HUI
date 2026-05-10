import Layout from "@/components/layout";
import { useApp } from "@/lib/store";
import { DashboardSkeleton } from "@/components/skeletons";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { calculateCGPA } from "@/lib/gpa";
import {
  BookOpen,
  CheckCircle,
  GraduationCap,
  TrendingUp,
  Calculator,
  ExternalLink,
  Globe,
  FileText,
  AlertCircle,
  Clock,
  CreditCard,
} from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { CompletionChecker } from "@/components/completion-checker";
import { AIAdvisorDashboard } from "@/components/ai-advisor-dashboard";

export default function Dashboard() {
  const { user, grades, curriculum, isLoading } = useApp();

  if (isLoading)
    return (
      <Layout>
        <DashboardSkeleton />
      </Layout>
    );
  if (!user) return null;

  const programmeData = curriculum.programmes.find(
    (p: any) => p.code === user.programme,
  );
  const reqs = programmeData?.graduationRequirements[user.modeOfEntry];

  const getAllCourses = () => {
    if (!programmeData) return [];
    const levels = programmeData.levels;
    let all: any[] = [];
    Object.values(levels).forEach((lvl: any) => {
      if (lvl.Harmattan) all = [...all, ...lvl.Harmattan];
      if (lvl.Rain) all = [...all, ...lvl.Rain];
      if (lvl.Electives) all = [...all, ...lvl.Electives];
    });
    return all;
  };

  const allCourses = getAllCourses();
  const currentCGPAValue = calculateCGPA(grades, allCourses);
  const currentCGPA = parseFloat(currentCGPAValue as unknown as string) || 0;

  let totalCreditsEarned = 0;
  let coreCreditsEarned = 0;
  let electiveCreditsEarned = 0;

  allCourses.forEach((course) => {
    if (grades[course.code] && grades[course.code] > 0) {
      const units = parseInt(course.units);
      totalCreditsEarned += units;
      if (course.status === "C") coreCreditsEarned += units;
      else electiveCreditsEarned += units;
    }
  });

  const totalProgress = reqs
    ? Math.min(100, (totalCreditsEarned / reqs.totalCredits) * 100)
    : 0;

  const email = `${user?.matricNumber.toLowerCase()}@alhikmah.edu.ng`;

  const portals = [
    {
      title: "Student Portal",
      description: "Access eCampus, courses, and learning materials",
      icon: Globe,
      url: "https://ecampus.alhikmahuniversity.edu.ng/portal/",
      iconBg: "bg-sky-50 dark:bg-sky-900/20",
      iconColor: "text-sky-500",
      accentBar: "bg-gradient-to-b from-sky-400 to-cyan-400",
      badge: "Primary",
    },
    {
      title: "Result Portal",
      description: "View and download official results and transcripts",
      icon: FileText,
      url: "https://portal.alhikmah.edu.ng/students/",
      iconBg: "bg-emerald-50 dark:bg-emerald-900/20",
      iconColor: "text-emerald-500",
      accentBar: "bg-gradient-to-b from-emerald-400 to-teal-400",
      badge: "Official",
    },
  ];

  const statCards = [
    {
      label: "Current CGPA",
      value: currentCGPA,
      suffix: "/ 5.00",
      progress: (currentCGPA / 5) * 100,
      icon: TrendingUp,
      iconBg: "bg-[#379C94]/10",
      iconColor: "text-[#379C94]",
      valueColor: "text-[#379C94]",
      delay: 0.15,
    },
    {
      label: "Total Credits",
      value: totalCreditsEarned,
      suffix: `/ ${reqs?.totalCredits || "?"}`,
      progress: totalProgress,
      icon: CreditCard,
      iconBg: "bg-[#379C94]/10",
      iconColor: "text-[#379C94]",
      valueColor: "text-[#379C94]",
      delay: 0.2,
    },
    {
      label: "Core Credits",
      value: coreCreditsEarned,
      suffix: `/ ${reqs?.coreCredits || "?"}`,
      progress: (coreCreditsEarned / (reqs?.coreCredits || 1)) * 100,
      icon: BookOpen,
      iconBg: "bg-[#379C94]/10",
      iconColor: "text-[#379C94]",
      valueColor: "text-[#379C94]",
      delay: 0.25,
    },
    {
      label: "Elective Credits",
      value: electiveCreditsEarned,
      suffix: `/ ${reqs?.electiveCredits || "?"}`,
      progress: (electiveCreditsEarned / (reqs?.electiveCredits || 1)) * 100,
      icon: GraduationCap,
      iconBg: "bg-[#379C94]/10",
      iconColor: "text-[#379C94]",
      valueColor: "text-[#379C94]",
      delay: 0.3,
    },
  ];

  const academicInfo = [
    { label: "Programme", value: user.programmeName, type: "badge" },
    { label: "Matric Number", value: user.matricNumber, type: "mono" },
    { label: "University Email", value: email, type: "link" },
    { label: "Mode of Entry", value: user.modeOfEntry, type: "text" },
    {
      label: "Department",
      value: user.department || "Computer Science",
      type: "text",
    },
    { label: "Year of Entry", value: user.yearOfEntry, type: "text" },
  ];

  return (
    <Layout>
      <div className="space-y-7">
        {/* Welcome Header */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="relative overflow-hidden rounded-2xl border border-slate-200/80 dark:border-slate-700/60 bg-white dark:bg-slate-900 p-7 shadow-sm"
        >
          <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#379C94] via-teal-400 to-cyan-300 rounded-t-2xl" />
          <div className="absolute -right-12 -top-12 w-48 h-48 rounded-full bg-[#379C94]/5 blur-2xl pointer-events-none" />

          <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100 tracking-tight">
                Welcome back,{" "}
                <span className="text-[#379C94]">
                  {user.name ? user.name.split(" ")[0] : "Student"}
                </span>
              </h1>
              <p className="text-sm text-slate-500 dark:text-slate-400 font-medium mt-1 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block" />
                {user.programmeName || "Programme"}
                <span className="text-slate-300 dark:text-slate-600">·</span>
                {user.level} Level
                <span className="text-slate-300 dark:text-slate-600">·</span>
                <span className="font-mono text-xs">{user.matricNumber}</span>
              </p>
            </div>
            <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 self-start md:self-auto">
              <Clock size={13} className="text-slate-400" />
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {new Date().toLocaleDateString("en-US", {
                  weekday: "short",
                  month: "short",
                  day: "numeric",
                })}
              </span>
            </div>
          </div>
        </motion.div>

        {/* University Portals */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="flex items-center gap-2 mb-3">
            <Globe className="h-4 w-4 text-slate-400" />
            <h2 className="text-sm font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500">
              University Portals
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {portals.map((portal, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.12 + i * 0.07 }}
              >
                <Card className="relative overflow-hidden border border-slate-200/80 dark:border-slate-700/60 bg-white dark:bg-slate-900 shadow-sm hover:shadow-md transition-shadow group">
                  <div
                    className={`absolute left-0 top-0 bottom-0 w-[3px] ${portal.accentBar}`}
                  />
                  <CardContent className="px-5 py-5">
                    <div className="flex items-start justify-between mb-3">
                      <div className={`p-2 rounded-lg ${portal.iconBg}`}>
                        <portal.icon
                          className={`h-4 w-4 ${portal.iconColor}`}
                        />
                      </div>
                      <Badge
                        variant="secondary"
                        className="text-xs font-medium"
                      >
                        {portal.badge}
                      </Badge>
                    </div>
                    <h3 className="font-semibold text-sm text-slate-700 dark:text-slate-200 mb-1">
                      {portal.title}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mb-4 leading-relaxed">
                      {portal.description}
                    </p>
                    <Button
                      size="sm"
                      className="w-full gap-2 bg-[#379C94] hover:bg-[#2d8079] text-white text-xs shadow-sm shadow-[#379C94]/20 transition-all"
                      onClick={() =>
                        window.open(portal.url, "_blank", "noopener,noreferrer")
                      }
                    >
                      <ExternalLink size={13} />
                      Visit Portal
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {statCards.map(
            ({
              label,
              value,
              suffix,
              progress,
              icon: Icon,
              iconBg,
              iconColor,
              valueColor,
              delay,
            }) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay }}
              >
                <Card className="border border-slate-200/80 dark:border-slate-700/60 bg-white dark:bg-slate-900 shadow-sm hover:shadow-md transition-shadow h-full">
                  <CardContent className="px-5 pt-5 pb-4">
                    <div className="flex items-center justify-between mb-4">
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                        {label}
                      </p>
                      <div className={`p-2 rounded-lg ${iconBg}`}>
                        <Icon className={`h-4 w-4 ${iconColor}`} />
                      </div>
                    </div>
                    <div className="flex items-end gap-1.5 mb-3">
                      <span
                        className={`text-3xl font-bold tabular-nums ${valueColor}`}
                      >
                        {value}
                      </span>
                      <span className="text-xs text-slate-400 dark:text-slate-500 mb-1 font-medium">
                        {suffix}
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                      <motion.div
                        className={`h-full rounded-full ${iconColor.replace("text-", "bg-")}`}
                        initial={{ width: 0 }}
                        animate={{ width: `${Math.min(100, progress)}%` }}
                        transition={{
                          duration: 0.7,
                          delay: delay + 0.2,
                          ease: "easeOut",
                        }}
                      />
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ),
          )}
        </div>

        {/* Completion Checker */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
        >
          <CompletionChecker
            user={user}
            grades={grades}
            curriculum={curriculum}
          />
        </motion.div>

        {/* AI Advisor */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <AIAdvisorDashboard studentId={user.id || ""} />
        </motion.div>

        {/* Bottom Row — Academic Status + Academic Journey */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Academic Status */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.42 }}
          >
            <Card className="border border-slate-200/80 dark:border-slate-700/60 bg-white dark:bg-slate-900 shadow-sm h-full">
              <CardHeader className="pb-3 pt-5 px-6 border-b border-slate-100 dark:border-slate-800">
                <CardTitle className="text-base font-semibold text-slate-700 dark:text-slate-200">
                  Academic Status
                </CardTitle>
                <CardDescription className="text-xs mt-0.5">
                  Your current standing and personal information
                </CardDescription>
              </CardHeader>
              <CardContent className="px-6 py-4 space-y-0">
                {academicInfo.map(({ label, value, type }, i) => (
                  <div
                    key={label}
                    className={`flex items-center justify-between py-3 ${i < academicInfo.length - 1 ? "border-b border-slate-100 dark:border-slate-800" : ""}`}
                  >
                    <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide">
                      {label}
                    </span>
                    {type === "badge" && (
                      <Badge
                        variant="outline"
                        className="text-xs font-medium max-w-[180px] truncate"
                      >
                        {value}
                      </Badge>
                    )}
                    {type === "mono" && (
                      <code className="text-xs font-mono bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 px-2 py-1 rounded">
                        {value}
                      </code>
                    )}
                    {type === "link" && (
                      <span className="text-xs text-[#379C94] font-medium truncate max-w-[180px]">
                        {value}
                      </span>
                    )}
                    {type === "text" && (
                      <span className="text-xs text-slate-600 dark:text-slate-400 font-medium">
                        {value}
                      </span>
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>

          {/* Academic Journey */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}
          >
            <Card className="border border-slate-200/80 dark:border-slate-700/60 bg-white dark:bg-slate-900 shadow-sm h-full">
              <CardHeader className="pb-3 pt-5 px-6 border-b border-slate-100 dark:border-slate-800">
                <CardTitle className="text-base font-semibold text-slate-700 dark:text-slate-200">
                  Academic Journey
                </CardTitle>
                <CardDescription className="text-xs mt-0.5">
                  Next steps and recommendations
                </CardDescription>
              </CardHeader>
              <CardContent className="px-6 py-5 space-y-5">
                {/* Graduation Progress */}
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-[#379C94]/10 flex-shrink-0">
                    <GraduationCap className="h-4 w-4 text-[#379C94]" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-sm font-semibold text-slate-700 dark:text-slate-200 mb-1">
                      Graduation Progress
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mb-2.5 leading-relaxed">
                      {totalCreditsEarned < (reqs?.totalCredits || 100) ? (
                        <>
                          Complete{" "}
                          <span className="font-bold text-[#379C94]">
                            {(reqs?.totalCredits || 0) - totalCreditsEarned}
                          </span>{" "}
                          more credits to graduate
                        </>
                      ) : (
                        "Credit requirement met! Check eligibility for graduation."
                      )}
                    </p>
                    <div className="h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                      <motion.div
                        className="h-full rounded-full bg-[#379C94]"
                        initial={{ width: 0 }}
                        animate={{ width: `${totalProgress}%` }}
                        transition={{
                          duration: 0.8,
                          delay: 0.6,
                          ease: "easeOut",
                        }}
                      />
                    </div>
                  </div>
                </div>

                {/* Quick Action Buttons */}
                <div className="grid grid-cols-2 gap-2">
                  {[
                    {
                      href: "/calculator",
                      icon: Calculator,
                      label: "GPA Calculator",
                    },
                    {
                      href: "/courses",
                      icon: BookOpen,
                      label: "Course Catalog",
                    },
                    {
                      href: "/eligibility",
                      icon: CheckCircle,
                      label: "Check Eligibility",
                    },
                  ].map(({ href, icon: Icon, label }) => (
                    <Link key={href} href={href} className="w-full">
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-full gap-2 text-xs border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-[#379C94] hover:text-white hover:border-[#379C94] transition-all"
                      >
                        <Icon className="h-3.5 w-3.5" />
                        {label}
                      </Button>
                    </Link>
                  ))}
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full gap-2 text-xs border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-[#379C94] hover:text-white hover:border-[#379C94] transition-all"
                    onClick={() =>
                      window.open(
                        "https://portal.alhikmah.edu.ng/students/",
                        "_blank",
                      )
                    }
                  >
                    <FileText className="h-3.5 w-3.5" />
                    Check Results
                  </Button>
                </div>

                {/* Transcripts hint */}
                <div className="flex items-start gap-3 p-3.5 bg-sky-50 dark:bg-sky-900/20 rounded-xl border border-sky-100 dark:border-sky-800">
                  <ExternalLink className="h-4 w-4 text-sky-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                      Need official transcripts?
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 leading-relaxed">
                      Visit the Result Portal to download official documents and
                      transcripts
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
}
