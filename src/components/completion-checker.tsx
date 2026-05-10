import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  CheckCircle,
  AlertCircle,
  Download,
  Trophy,
  Layers,
  BookOpen,
  GraduationCap,
} from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";

interface CompletionCheckerProps {
  user: any;
  grades: any;
  curriculum: any;
}

export function CompletionChecker({
  user,
  grades,
  curriculum,
}: CompletionCheckerProps) {
  const [downloading, setDownloading] = useState(false);

  const programmeData = curriculum.programmes.find(
    (p: any) => p.code === user.programme,
  );
  if (!programmeData) return null;

  const reqs = programmeData.graduationRequirements[user.modeOfEntry];
  if (!reqs) return null;

  const getAllCourses = () => {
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
  let passedCourses = 0;

  allCourses.forEach((course) => {
    if (grades[course.code] && grades[course.code] > 0) {
      const units = parseInt(course.units);
      totalCreditsEarned += units;
      if (course.status === "C") coreCreditsEarned += units;
      else electiveCreditsEarned += units;
      passedCourses += 1;
    }
  });

  const totalCreditsOK = totalCreditsEarned >= reqs.totalCredits;
  const coreCreditsOK = coreCreditsEarned >= reqs.coreCredits;
  const electiveCreditsOK = electiveCreditsEarned >= reqs.electiveCredits;
  const isCompleted = totalCreditsOK && coreCreditsOK && electiveCreditsOK;

  const downloadSpreadsheet = async () => {
    setDownloading(true);
    try {
      const rows: string[][] = [];

      allCourses.forEach((course) => {
        const gradePoint = grades[course.code];
        if (gradePoint) {
          const gradeLetter =
            gradePoint === 5
              ? "A"
              : gradePoint === 4
                ? "B"
                : gradePoint === 3
                  ? "C"
                  : gradePoint === 2
                    ? "D"
                    : gradePoint === 1
                      ? "E"
                      : "F";
          const points = gradePoint * parseInt(course.units);
          rows.push([
            course.code,
            course.title,
            course.units,
            gradeLetter,
            points.toString(),
          ]);
        }
      });

      rows.push([]);
      rows.push(["SUMMARY", "", "", "", ""]);
      rows.push([
        "Total Credits Earned",
        totalCreditsEarned.toString(),
        "",
        "",
        "",
      ]);
      rows.push([
        "Total Credits Required",
        reqs.totalCredits.toString(),
        "",
        "",
        "",
      ]);
      rows.push([
        "Core Credits Earned",
        coreCreditsEarned.toString(),
        "",
        "",
        "",
      ]);
      rows.push([
        "Core Credits Required",
        reqs.coreCredits.toString(),
        "",
        "",
        "",
      ]);
      rows.push([
        "Elective Credits Earned",
        electiveCreditsEarned.toString(),
        "",
        "",
        "",
      ]);
      rows.push([
        "Elective Credits Required",
        reqs.electiveCredits.toString(),
        "",
        "",
        "",
      ]);
      rows.push(["Courses Passed", passedCourses.toString(), "", "", ""]);

      const csvContent = [
        ["Student Information"],
        ["Name", user.name],
        ["Matric Number", user.matricNumber],
        ["Programme", user.programmeName],
        ["Level", user.level],
        [],
        ["Course Code", "Title", "Units", "Grade", "Points"],
        ...rows,
      ]
        .map((row) => (Array.isArray(row) ? row.join(",") : row))
        .join("\n");

      const element = document.createElement("a");
      element.setAttribute(
        "href",
        "data:text/csv;charset=utf-8," + encodeURIComponent(csvContent),
      );
      element.setAttribute("download", `${user.matricNumber}_transcript.csv`);
      element.style.display = "none";
      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);
    } finally {
      setDownloading(false);
    }
  };

  const creditRows = [
    {
      label: "Total Credits",
      current: totalCreditsEarned,
      required: reqs.totalCredits,
      met: totalCreditsOK,
      icon: Layers,
      barColor: totalCreditsOK ? "bg-[#379C94]" : "bg-amber-400",
      delay: 0,
    },
    {
      label: "Core Credits",
      current: coreCreditsEarned,
      required: reqs.coreCredits,
      met: coreCreditsOK,
      icon: BookOpen,
      barColor: coreCreditsOK ? "bg-[#379C94]" : "bg-amber-400",
      delay: 0.07,
    },
    {
      label: "Elective Credits",
      current: electiveCreditsEarned,
      required: reqs.electiveCredits,
      met: electiveCreditsOK,
      icon: GraduationCap,
      barColor: electiveCreditsOK ? "bg-[#379C94]" : "bg-amber-400",
      delay: 0.14,
    },
  ];

  return (
    <Card
      className={`relative overflow-hidden border shadow-sm ${
        isCompleted
          ? "border-emerald-200 dark:border-emerald-800 bg-white dark:bg-slate-900"
          : "border-amber-200 dark:border-amber-800 bg-white dark:bg-slate-900"
      }`}
    >
      {/* Top accent bar */}
      <div
        className={`absolute top-0 left-0 right-0 h-[3px] ${
          isCompleted
            ? "bg-gradient-to-r from-emerald-400 to-teal-400"
            : "bg-gradient-to-r from-amber-400 to-orange-400"
        }`}
      />

      <CardHeader className="pb-4 pt-6 px-6">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div
              className={`p-2.5 rounded-xl ${
                isCompleted
                  ? "bg-emerald-50 dark:bg-emerald-900/20"
                  : "bg-amber-50 dark:bg-amber-900/20"
              }`}
            >
              {isCompleted ? (
                <Trophy className="h-5 w-5 text-emerald-500" />
              ) : (
                <AlertCircle className="h-5 w-5 text-amber-500" />
              )}
            </div>
            <div>
              <h3 className="font-semibold text-slate-700 dark:text-slate-200 text-base leading-tight">
                {isCompleted ? "Graduation Ready! 🎓" : "Graduation Progress"}
              </h3>
              <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">
                {isCompleted
                  ? "You have met all graduation requirements"
                  : "Complete all requirements to graduate"}
              </p>
            </div>
          </div>
          {isCompleted && (
            <Badge className="bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800 text-xs font-semibold">
              Eligible
            </Badge>
          )}
        </div>
      </CardHeader>

      <CardContent className="px-6 pb-6 space-y-4">
        {creditRows.map(
          ({ label, current, required, met, icon: Icon, barColor, delay }) => {
            const progress = Math.min(100, (current / required) * 100);
            return (
              <motion.div
                key={label}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay, duration: 0.3 }}
                className="space-y-1.5"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {met ? (
                      <CheckCircle className="h-3.5 w-3.5 text-emerald-500 flex-shrink-0" />
                    ) : (
                      <AlertCircle className="h-3.5 w-3.5 text-amber-500 flex-shrink-0" />
                    )}
                    <span className="text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wide">
                      {label}
                    </span>
                  </div>
                  <span
                    className={`text-xs font-bold tabular-nums ${
                      met
                        ? "text-emerald-600 dark:text-emerald-400"
                        : "text-amber-600 dark:text-amber-400"
                    }`}
                  >
                    {current}{" "}
                    <span className="font-normal text-slate-400">
                      / {required}
                    </span>
                  </span>
                </div>
                <div className="h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <motion.div
                    className={`h-full rounded-full ${barColor}`}
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{
                      duration: 0.7,
                      delay: delay + 0.2,
                      ease: "easeOut",
                    }}
                  />
                </div>
              </motion.div>
            );
          },
        )}

        {isCompleted && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="pt-1"
          >
            <Button
              onClick={downloadSpreadsheet}
              disabled={downloading}
              size="sm"
              className="w-full gap-2 bg-[#379C94] hover:bg-[#2d8079] text-white shadow-sm shadow-[#379C94]/20 transition-all text-xs"
            >
              <Download className="h-3.5 w-3.5" />
              {downloading ? "Downloading..." : "Download Transcript"}
            </Button>
          </motion.div>
        )}
      </CardContent>
    </Card>
  );
}
