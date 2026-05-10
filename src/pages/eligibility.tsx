import Layout from "@/components/layout";
import { useApp } from "@/lib/store";
import { EligibilitySkeleton } from "@/components/skeletons";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  CheckCircle,
  XCircle,
  AlertTriangle,
  BadgeCheck,
  GraduationCap,
  BookOpen,
  Layers,
} from "lucide-react";
import { motion } from "framer-motion";

export default function EligibilityPage() {
  const { user, grades, curriculum, isLoading } = useApp();

  if (isLoading)
    return (
      <Layout>
        <EligibilitySkeleton />
      </Layout>
    );
  if (!user) return null;

  const programmeData = curriculum.programmes.find(
    (p: any) => p.code === user.programme,
  );
  const reqs = programmeData?.graduationRequirements[user.modeOfEntry];

  if (!reqs) return <div>Requirements not found</div>;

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

  let totalCreditsEarned = 0;
  let coreCreditsEarned = 0;
  let electiveCreditsEarned = 0;
  let failedCoreCourses: any[] = [];
  let outstandingCoreCourses: any[] = [];

  allCourses.forEach((course) => {
    const grade = grades[course.code];
    const units = parseInt(course.units);

    if (course.status === "C") {
      if (grade !== undefined && grade > 0) {
        coreCreditsEarned += units;
        totalCreditsEarned += units;
      } else if (grade !== undefined && grade === 0) {
        failedCoreCourses.push(course);
      } else {
        outstandingCoreCourses.push(course);
      }
    } else {
      if (grade !== undefined && grade > 0) {
        electiveCreditsEarned += units;
        totalCreditsEarned += units;
      }
    }
  });

  const isTotalMet = totalCreditsEarned >= reqs.totalCredits;
  const isCoreMet = coreCreditsEarned >= reqs.coreCredits;
  const isElectiveMet = electiveCreditsEarned >= reqs.electiveCredits;
  const hasNoOutstandingCore =
    outstandingCoreCourses.length === 0 && failedCoreCourses.length === 0;

  const isEligible =
    isTotalMet && isCoreMet && isElectiveMet && hasNoOutstandingCore;

  const requirementCards = [
    {
      title: "Total Credits",
      current: totalCreditsEarned,
      required: reqs.totalCredits,
      met: isTotalMet,
      icon: Layers,
      iconBg: "bg-violet-50 dark:bg-violet-900/20",
      iconColor: "text-violet-500",
      barColor: "bg-violet-500",
      accentBar: "bg-gradient-to-b from-violet-400 to-purple-400",
      delay: 0.1,
    },
    {
      title: "Core Credits",
      current: coreCreditsEarned,
      required: reqs.coreCredits,
      met: isCoreMet,
      icon: BookOpen,
      iconBg: "bg-amber-50 dark:bg-amber-900/20",
      iconColor: "text-amber-500",
      barColor: "bg-amber-500",
      accentBar: "bg-gradient-to-b from-amber-400 to-orange-400",
      delay: 0.15,
    },
    {
      title: "Elective Credits",
      current: electiveCreditsEarned,
      required: reqs.electiveCredits,
      met: isElectiveMet,
      icon: GraduationCap,
      iconBg: "bg-[#379C94]/10",
      iconColor: "text-[#379C94]",
      barColor: "bg-[#379C94]",
      accentBar: "bg-gradient-to-b from-[#379C94] to-teal-400",
      delay: 0.2,
    },
  ];

  return (
    <Layout>
      <div className="space-y-7">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="relative overflow-hidden rounded-2xl border border-slate-200/80 dark:border-slate-700/60 bg-white dark:bg-slate-900 p-7 shadow-sm"
        >
          <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#379C94] via-teal-400 to-cyan-300 rounded-t-2xl" />
          <div className="absolute -right-12 -top-12 w-48 h-48 rounded-full bg-[#379C94]/5 blur-2xl pointer-events-none" />
          <div className="flex items-center gap-4 relative">
            <div className="flex-shrink-0 p-3.5 rounded-xl bg-[#379C94] text-white shadow-lg shadow-[#379C94]/20">
              <BadgeCheck className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100 tracking-tight">
                Graduation Eligibility
              </h1>
              <p className="text-sm text-slate-500 dark:text-slate-400 font-medium mt-0.5">
                Verify your status against graduation requirements
              </p>
            </div>
          </div>
        </motion.div>

        {/* Eligibility Status Banner */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08 }}
          className={`relative overflow-hidden rounded-2xl border p-6 ${
            isEligible
              ? "bg-emerald-50 dark:bg-emerald-900/20 border-emerald-200 dark:border-emerald-800"
              : "bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800"
          }`}
        >
          <div
            className={`absolute top-0 left-0 right-0 h-[3px] ${isEligible ? "bg-gradient-to-r from-emerald-400 to-teal-400" : "bg-gradient-to-r from-red-400 to-rose-400"}`}
          />
          <div className="flex items-start gap-4">
            <div
              className={`p-3 rounded-xl flex-shrink-0 ${isEligible ? "bg-emerald-100 dark:bg-emerald-900/40" : "bg-red-100 dark:bg-red-900/40"}`}
            >
              {isEligible ? (
                <CheckCircle className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
              ) : (
                <XCircle className="h-6 w-6 text-red-600 dark:text-red-400" />
              )}
            </div>
            <div>
              <h2
                className={`text-lg font-bold ${isEligible ? "text-emerald-800 dark:text-emerald-300" : "text-red-800 dark:text-red-300"}`}
              >
                {isEligible ? "Eligible for Graduation" : "Not Yet Eligible"}
              </h2>
              <p
                className={`text-sm mt-0.5 ${isEligible ? "text-emerald-700 dark:text-emerald-400" : "text-red-700 dark:text-red-400"}`}
              >
                {isEligible
                  ? "Congratulations! You have met all the requirements for graduation."
                  : "You have not yet met all the requirements. Please review the details below."}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Requirement Cards */}
        <div className="grid gap-4 md:grid-cols-3">
          {requirementCards.map(
            ({
              title,
              current,
              required,
              met,
              icon: Icon,
              iconBg,
              iconColor,
              barColor,
              accentBar,
              delay,
            }) => {
              const progress = Math.min(100, (current / required) * 100);
              return (
                <motion.div
                  key={title}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay }}
                >
                  <Card className="relative overflow-hidden border border-slate-200/80 dark:border-slate-700/60 bg-white dark:bg-slate-900 shadow-sm hover:shadow-md transition-shadow h-full">
                    <div
                      className={`absolute left-0 top-0 bottom-0 w-[3px] ${accentBar}`}
                    />
                    <CardContent className="px-5 pt-5 pb-4">
                      <div className="flex items-center justify-between mb-4">
                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                          {title}
                        </p>
                        <div className={`p-2 rounded-lg ${iconBg}`}>
                          <Icon className={`h-4 w-4 ${iconColor}`} />
                        </div>
                      </div>

                      <div className="flex items-end gap-1.5 mb-3">
                        <span
                          className={`text-3xl font-bold tabular-nums ${met ? iconColor : "text-slate-700 dark:text-slate-200"}`}
                        >
                          {current}
                        </span>
                        <span className="text-xs text-slate-400 dark:text-slate-500 mb-1 font-medium">
                          / {required}
                        </span>
                      </div>

                      <div className="h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden mb-2">
                        <motion.div
                          className={`h-full rounded-full ${met ? barColor : "bg-slate-300 dark:bg-slate-600"}`}
                          initial={{ width: 0 }}
                          animate={{ width: `${progress}%` }}
                          transition={{
                            duration: 0.7,
                            delay: delay + 0.2,
                            ease: "easeOut",
                          }}
                        />
                      </div>

                      <div className="flex items-center gap-1.5">
                        {met ? (
                          <CheckCircle className="h-3 w-3 text-emerald-500" />
                        ) : (
                          <AlertTriangle className="h-3 w-3 text-amber-500" />
                        )}
                        <p
                          className={`text-xs font-medium ${met ? "text-emerald-600 dark:text-emerald-400" : "text-amber-600 dark:text-amber-400"}`}
                        >
                          {met
                            ? "Requirement met"
                            : `${required - current} more needed`}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            },
          )}
        </div>

        {/* Outstanding Requirements */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="space-y-4"
        >
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-slate-400" />
            <h3 className="text-sm font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500">
              Outstanding Requirements
            </h3>
          </div>

          {/* Failed Core Courses */}
          {failedCoreCourses.length > 0 && (
            <Card className="relative overflow-hidden border border-red-200 dark:border-red-800 bg-white dark:bg-slate-900 shadow-sm">
              <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-gradient-to-b from-red-400 to-rose-400" />
              <CardHeader className="pb-3 pt-5 px-6">
                <CardTitle className="text-sm font-semibold text-red-600 dark:text-red-400 flex items-center gap-2">
                  <XCircle className="h-4 w-4" />
                  Failed Core Courses — Must Retake
                </CardTitle>
              </CardHeader>
              <CardContent className="px-6 pb-5">
                <div className="space-y-2">
                  {failedCoreCourses.map((c) => (
                    <div
                      key={c.code}
                      className="flex items-center justify-between py-2 border-b border-slate-100 dark:border-slate-800 last:border-0"
                    >
                      <span className="font-mono text-sm font-semibold text-red-500 dark:text-red-400">
                        {c.code}
                      </span>
                      <span className="text-sm text-slate-600 dark:text-slate-400 truncate max-w-[200px]">
                        {c.title}
                      </span>
                      <span className="text-xs text-slate-400 dark:text-slate-500 ml-2 flex-shrink-0">
                        {c.units} units
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Outstanding Core Courses */}
          {outstandingCoreCourses.length > 0 && (
            <Card className="relative overflow-hidden border border-amber-200 dark:border-amber-800 bg-white dark:bg-slate-900 shadow-sm">
              <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-gradient-to-b from-amber-400 to-orange-400" />
              <CardHeader className="pb-3 pt-5 px-6">
                <CardTitle className="text-sm font-semibold text-amber-600 dark:text-amber-400 flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4" />
                  Outstanding Core Courses
                </CardTitle>
              </CardHeader>
              <CardContent className="px-6 pb-5">
                <div className="space-y-2">
                  {outstandingCoreCourses.map((c) => (
                    <div
                      key={c.code}
                      className="flex items-center justify-between py-2 border-b border-slate-100 dark:border-slate-800 last:border-0"
                    >
                      <span className="font-mono text-sm font-semibold text-[#379C94]">
                        {c.code}
                      </span>
                      <span className="text-sm text-slate-600 dark:text-slate-400 truncate max-w-[220px]">
                        {c.title}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* All clear */}
          {hasNoOutstandingCore && failedCoreCourses.length === 0 && (
            <Card className="relative overflow-hidden border border-emerald-200 dark:border-emerald-800 bg-white dark:bg-slate-900 shadow-sm">
              <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-gradient-to-b from-emerald-400 to-teal-400" />
              <CardContent className="px-6 py-5">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-emerald-50 dark:bg-emerald-900/20">
                    <CheckCircle className="h-4 w-4 text-emerald-500" />
                  </div>
                  <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                    All core courses completed successfully.
                  </p>
                </div>
              </CardContent>
            </Card>
          )}
        </motion.div>
      </div>
    </Layout>
  );
}
