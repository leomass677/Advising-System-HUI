import Layout from "@/components/layout";
import { useState } from "react";
import { useApp } from "@/lib/store";
import { CalculatorSkeleton } from "@/components/skeletons";
import { motion, AnimatePresence } from "framer-motion";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Plus,
  Trash2,
  Calculator,
  History,
  TrendingUp,
  Target,
  CheckCircle2,
  AlertTriangle,
  Zap,
  Copy,
  Download,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useQuery, useMutation } from "@tanstack/react-query";
import { request } from "http";

interface CourseRow {
  id: string;
  name: string;
  units: string;
  grade: string;
}

const gradeColors: Record<string, string> = {
  A: "bg-emerald-50 text-emerald-600 border-emerald-200 dark:bg-emerald-900/20 dark:text-emerald-400 dark:border-emerald-800",
  B: "bg-sky-50 text-sky-600 border-sky-200 dark:bg-sky-900/20 dark:text-sky-400 dark:border-sky-800",
  C: "bg-amber-50 text-amber-600 border-amber-200 dark:bg-amber-900/20 dark:text-amber-400 dark:border-amber-800",
  D: "bg-orange-50 text-orange-600 border-orange-200 dark:bg-orange-900/20 dark:text-orange-400 dark:border-orange-800",
  F: "bg-red-50 text-red-600 border-red-200 dark:bg-red-900/20 dark:text-red-400 dark:border-red-800",
};

export default function CalculatorPage() {
  const { user, isLoading } = useApp();

  if (isLoading)
    return (
      <Layout>
        <CalculatorSkeleton />
      </Layout>
    );
  if (!user) return null;
  const { toast } = useToast();
  const [courses, setCourses] = useState<CourseRow[]>([
    { id: Math.random().toString(), name: "", units: "", grade: "" },
  ]);

  const { data: savedCalculations, isLoading: loadingHistory } = useQuery<
    any[]
  >({
    queryKey: ["/api/gpa-calculations"],
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("DELETE", `/api/gpa-calculations/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/gpa-calculations"] });
      toast({ title: "Calculation deleted" });
    },
  });

  const addCourse = () => {
    setCourses([
      ...courses,
      { id: Math.random().toString(), name: "", units: "", grade: "" },
    ]);
  };

  const removeCourse = (id: string) => {
    if (courses.length > 1) {
      setCourses(courses.filter((c) => c.id !== id));
    }
  };

  const updateCourse = (id: string, field: keyof CourseRow, value: string) => {
    setCourses(
      courses.map((c) => (c.id === id ? { ...c, [field]: value } : c)),
    );
  };

  const calculateGPA = () => {
    let totalPoints = 0;
    let totalUnits = 0;
    courses.forEach((c) => {
      const units = parseFloat(c.units);
      const gradePoint = getGradePoint(c.grade);
      if (!isNaN(units) && c.grade) {
        totalPoints += units * gradePoint;
        totalUnits += units;
      }
    });
    return totalUnits === 0 ? "0.00" : (totalPoints / totalUnits).toFixed(2);
  };

  const getGradePoint = (grade: string) => {
    const points: Record<string, number> = { A: 5, B: 4, C: 3, D: 2, F: 0 };
    return points[grade] || 0;
  };

  const currentGPA = calculateGPA();

  const getGPAClassification = (gpa: string) => {
    const gpaNum = parseFloat(gpa);
    switch (true) {
      case gpaNum >= 4.5 && gpaNum <= 5.0:
        return {
          text: "First Class Honours",
          color: "text-emerald-600 dark:text-emerald-400",
          bgColor:
            "bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800",
          icon: CheckCircle2,
          barColor: "bg-emerald-500",
          emoji: "🏆",
          percentage: 100,
        };
      case gpaNum >= 3.5 && gpaNum < 4.5:
        return {
          text: "Second Class Upper",
          color: "text-sky-600 dark:text-sky-400",
          bgColor:
            "bg-sky-50 dark:bg-sky-900/20 border border-sky-200 dark:border-sky-800",
          icon: TrendingUp,
          barColor: "bg-sky-500",
          emoji: "⭐",
          percentage: 85,
        };
      case gpaNum >= 2.4 && gpaNum < 3.5:
        return {
          text: "Second Class Lower",
          color: "text-indigo-600 dark:text-indigo-400",
          bgColor:
            "bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800",
          icon: Target,
          barColor: "bg-indigo-500",
          emoji: "📚",
          percentage: 70,
        };
      case gpaNum >= 1.5 && gpaNum < 2.4:
        return {
          text: "Third Class",
          color: "text-amber-600 dark:text-amber-400",
          bgColor:
            "bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800",
          icon: AlertTriangle,
          barColor: "bg-amber-500",
          emoji: "📝",
          percentage: 50,
        };
      case gpaNum >= 1.0 && gpaNum < 1.5:
        return {
          text: "Pass",
          color: "text-orange-600 dark:text-orange-400",
          bgColor:
            "bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800",
          icon: Zap,
          barColor: "bg-orange-500",
          emoji: "✅",
          percentage: 35,
        };
      case gpaNum >= 0.0 && gpaNum < 1.0:
        return {
          text: "Probation",
          color: "text-red-600 dark:text-red-400",
          bgColor:
            "bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800",
          icon: AlertTriangle,
          barColor: "bg-red-500",
          emoji: "⚠️",
          percentage: 20,
        };
      default:
        return {
          text: "Enter grades to calculate",
          color: "text-slate-500 dark:text-slate-400",
          bgColor:
            "bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700",
          icon: Calculator,
          barColor: "bg-slate-300",
          emoji: "📊",
          percentage: 0,
        };
    }
  };

  const classification = getGPAClassification(currentGPA);
  const filledCourses = courses.filter((c) => c.units && c.grade);
  const totalCredits = courses.reduce(
    (sum, c) => sum + parseFloat(c.units || "0"),
    0,
  );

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
              <Calculator className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100 tracking-tight">
                GPA Calculator
              </h1>
              <p className="text-sm text-slate-500 dark:text-slate-400 font-medium mt-0.5">
                Calculate your projected GPA and track academic progress
              </p>
            </div>
          </div>
        </motion.div>

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.1 }}
          className="grid gap-4 grid-cols-3"
        >
          {[
            {
              label: "Courses",
              value: filledCourses.length,
              icon: Calculator,
              color: "text-[#379C94]",
              bg: "bg-[#379C94]/10",
            },
            {
              label: "Total Credits",
              value: totalCredits.toFixed(1),
              icon: Target,
              color: "text-violet-500",
              bg: "bg-violet-50 dark:bg-violet-900/20",
            },
            {
              label: "GPA",
              value: currentGPA,
              icon: TrendingUp,
              color: "text-emerald-500",
              bg: "bg-emerald-50 dark:bg-emerald-900/20",
            },
          ].map(({ label, value, icon: Icon, color, bg }) => (
            <Card
              key={label}
              className="border border-slate-200/80 dark:border-slate-700/60 bg-white dark:bg-slate-900 shadow-sm"
            >
              <CardContent className="pt-5 pb-4 px-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-1">
                      {label}
                    </p>
                    <motion.p
                      key={String(value)}
                      initial={{ scale: 0.85, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className={`text-2xl font-bold ${color}`}
                    >
                      {value}
                    </motion.p>
                  </div>
                  <div className={`p-2.5 rounded-xl ${bg}`}>
                    <Icon className={`h-5 w-5 ${color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Course Input */}
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.15 }}
          >
            <Card className="border border-slate-200/80 dark:border-slate-700/60 bg-white dark:bg-slate-900 shadow-sm">
              <CardHeader className="pb-4 pt-5 px-6 border-b border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-[#379C94]/10">
                    <Calculator className="h-4 w-4 text-[#379C94]" />
                  </div>
                  <div>
                    <CardTitle className="text-base font-semibold text-slate-700 dark:text-slate-200">
                      Course Details
                    </CardTitle>
                    <CardDescription className="text-xs mt-0.5">
                      Add courses, enter credits and expected grades
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-3 pt-5 px-6 pb-6">
                <AnimatePresence mode="popLayout">
                  {courses.map((course, index) => (
                    <motion.div
                      key={course.id}
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: 20, height: 0 }}
                      transition={{ duration: 0.2 }}
                      className="group flex items-end gap-3 p-4 rounded-xl border border-slate-100 dark:border-slate-800 hover:border-[#379C94]/30 dark:hover:border-[#379C94]/30 hover:bg-slate-50/60 dark:hover:bg-slate-800/40 transition-all"
                    >
                      {/* Index */}
                      <div className="flex-shrink-0 w-6 h-6 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-1">
                        <span className="text-xs font-semibold text-slate-400 dark:text-slate-500">
                          {index + 1}
                        </span>
                      </div>

                      {/* Course Name */}
                      <div className="flex-1 min-w-0">
                        <label className="text-xs font-semibold text-slate-400 dark:text-slate-500 mb-1.5 block uppercase tracking-wide">
                          Course
                        </label>
                        <Input
                          placeholder="e.g. MTH101"
                          value={course.name}
                          onChange={(e) =>
                            updateCourse(course.id, "name", e.target.value)
                          }
                          className="h-9 text-sm border-slate-200 dark:border-slate-700 focus-visible:ring-[#379C94]/20 focus-visible:border-[#379C94]"
                        />
                      </div>

                      {/* Units */}
                      <div className="w-20 flex-shrink-0">
                        <label className="text-xs font-semibold text-slate-400 dark:text-slate-500 mb-1.5 block uppercase tracking-wide">
                          Units
                        </label>
                        <Input
                          type="number"
                          placeholder="0"
                          value={course.units}
                          min="0"
                          max="6"
                          step="0.5"
                          onChange={(e) => {
                            const val = e.target.value;
                            if (val === "" || parseFloat(val) >= 0) {
                              updateCourse(course.id, "units", val);
                            }
                          }}
                          className="h-9 text-sm text-center border-slate-200 dark:border-slate-700 focus-visible:ring-[#379C94]/20 focus-visible:border-[#379C94]"
                        />
                      </div>

                      {/* Grade */}
                      <div className="w-24 flex-shrink-0">
                        <label className="text-xs font-semibold text-slate-400 dark:text-slate-500 mb-1.5 block uppercase tracking-wide">
                          Grade
                        </label>
                        <Select
                          value={course.grade}
                          onValueChange={(val) =>
                            updateCourse(course.id, "grade", val)
                          }
                        >
                          <SelectTrigger
                            className={`h-9 text-sm font-semibold border transition-colors ${
                              course.grade
                                ? gradeColors[course.grade]
                                : "border-slate-200 dark:border-slate-700 text-slate-400"
                            }`}
                          >
                            <SelectValue placeholder="—" />
                          </SelectTrigger>
                          <SelectContent>
                            {["A", "B", "C", "D", "F"].map((g) => (
                              <SelectItem key={g} value={g}>
                                <span className="font-semibold">{g}</span>
                                <span className="ml-2 text-slate-400 text-xs">
                                  ({getGradePoint(g)} pts)
                                </span>
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      {/* Delete */}
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => removeCourse(course.id)}
                        disabled={courses.length === 1}
                        className="h-9 w-9 flex-shrink-0 mb-0 text-slate-300 dark:text-slate-600 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 opacity-0 group-hover:opacity-100 transition-all"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </motion.div>
                  ))}
                </AnimatePresence>

                <Button
                  variant="outline"
                  onClick={addCourse}
                  className="w-full border-dashed border-2 border-[#379C94]/30 dark:border-[#379C94]/20 hover:border-[#379C94]/60 hover:bg-[#379C94]/5 text-[#379C94] font-semibold py-5 transition-all gap-2"
                >
                  <Plus className="h-4 w-4" /> Add Course
                </Button>
              </CardContent>
            </Card>
          </motion.div>

          {/* GPA Result Sidebar */}
          <motion.div
            className="space-y-4"
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
          >
            <Card className="border border-slate-200/80 dark:border-slate-700/60 bg-white dark:bg-slate-900 shadow-sm overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#379C94] to-teal-400" />
              <CardHeader className="pb-2 pt-6 px-6 text-center">
                <CardTitle className="text-sm font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                  Projected GPA
                </CardTitle>
              </CardHeader>
              <CardContent className="px-6 pb-6 space-y-5 text-center">
                {/* GPA Number */}
                <motion.div
                  key={currentGPA}
                  initial={{ scale: 0.85, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 100 }}
                >
                  <span className="text-6xl font-black text-slate-800 dark:text-slate-100 tracking-tight tabular-nums">
                    {currentGPA}
                  </span>
                  <p className="text-xs text-slate-400 dark:text-slate-500 mt-1 font-medium">
                    out of 5.0
                  </p>
                </motion.div>

                {/* Progress */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-medium text-slate-400">
                      Progress
                    </span>
                    <span
                      className={`text-xs font-bold ${classification.color}`}
                    >
                      {classification.percentage}%
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <motion.div
                      className={`h-full rounded-full ${classification.barColor}`}
                      initial={{ width: 0 }}
                      animate={{ width: `${classification.percentage}%` }}
                      transition={{ duration: 0.6, ease: "easeOut" }}
                    />
                  </div>
                </div>

                {/* Classification */}
                <div
                  className={`flex items-center gap-2.5 px-4 py-3 rounded-xl ${classification.bgColor}`}
                >
                  <classification.icon
                    className={`h-4 w-4 ${classification.color} flex-shrink-0`}
                  />
                  <p
                    className={`font-semibold text-sm ${classification.color}`}
                  >
                    {classification.text}
                  </p>
                  <span className="ml-auto text-base">
                    {classification.emoji}
                  </span>
                </div>

                {/* Summary */}
                <p className="text-xs text-slate-400 dark:text-slate-500 bg-slate-50 dark:bg-slate-800/60 rounded-lg px-3 py-2.5 leading-relaxed">
                  {filledCourses.length > 0
                    ? `${filledCourses.length} course${filledCourses.length !== 1 ? "s" : ""} · ${totalCredits.toFixed(1)} total credits`
                    : "Add courses and grades to calculate your GPA"}
                </p>

                {/* Actions */}
                <div className="flex gap-2 pt-1">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1 gap-1.5 text-xs border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-[#379C94]/40 hover:text-[#379C94]"
                    onClick={() => {
                      const text = `Projected GPA: ${currentGPA}\nClassification: ${classification.text}`;
                      navigator.clipboard.writeText(text);
                      toast({ title: "Copied to clipboard!" });
                    }}
                  >
                    <Copy className="h-3.5 w-3.5" /> Copy
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1 gap-1.5 text-xs border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-[#379C94]/40 hover:text-[#379C94]"
                  >
                    <Download className="h-3.5 w-3.5" /> Export
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* History */}
        {!loadingHistory &&
          savedCalculations &&
          savedCalculations.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.3 }}
            >
              <Card className="border border-slate-200/80 dark:border-slate-700/60 bg-white dark:bg-slate-900 shadow-sm overflow-hidden">
                <CardHeader className="pb-3 pt-5 px-6 border-b border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800">
                      <History className="h-4 w-4 text-slate-500 dark:text-slate-400" />
                    </div>
                    <div>
                      <CardTitle className="text-base font-semibold text-slate-700 dark:text-slate-200">
                        Calculation History
                      </CardTitle>
                      <CardDescription className="text-xs mt-0.5">
                        Your recent GPA calculations
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="divide-y divide-slate-100 dark:divide-slate-800 max-h-[360px] overflow-y-auto">
                    {savedCalculations.map((item: any, idx: number) => (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.04 }}
                        className="flex items-center justify-between px-6 py-3.5 hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors group"
                      >
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-slate-700 dark:text-slate-200 truncate">
                            {item.name}
                          </p>
                          <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">
                            {new Date(item.createdAt).toLocaleDateString(
                              "en-US",
                              {
                                year: "numeric",
                                month: "short",
                                day: "numeric",
                                hour: "2-digit",
                                minute: "2-digit",
                              },
                            )}
                          </p>
                        </div>
                        <div className="flex items-center gap-3 ml-4">
                          <span className="font-mono font-bold text-sm text-[#379C94] bg-[#379C94]/10 px-2.5 py-1 rounded-lg">
                            {item.cgpa}
                          </span>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => deleteMutation.mutate(item.id)}
                            className="h-8 w-8 p-0 text-slate-300 dark:text-slate-600 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 opacity-0 group-hover:opacity-100 transition-all"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </Button>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}
      </div>
    </Layout>
  );
}
