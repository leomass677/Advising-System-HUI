import Layout from "@/components/layout";
import { useApp } from "@/lib/store";
import { ResultsSkeleton } from "@/components/skeletons";
import { getGradePoint } from "@/lib/gpa";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import {
  Trash2,
  BookOpen,
  Zap,
  Bookmark,
  Award,
  GraduationCap,
} from "lucide-react";
import { motion } from "framer-motion";

export default function ResultsPage() {
  const { user, curriculum, grades, updateGrade, isLoading } = useApp();
  const { toast } = useToast();

  if (isLoading)
    return (
      <Layout>
        <ResultsSkeleton />
      </Layout>
    );
  if (!user) return null;
  const [savingCourse, setSavingCourse] = useState<string | null>(null);

  const handleGradeChange = async (courseCode: string, gradePoint: number) => {
    setSavingCourse(courseCode);
    try {
      await updateGrade(courseCode, gradePoint);
      toast({ title: "Grade saved successfully" });
    } catch (error: any) {
      toast({
        title: "Error saving grade",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setSavingCourse(null);
    }
  };

  if (!user) return null;

  const programmeData = curriculum.programmes.find(
    (p: any) => p.code === user.programme,
  );
  if (!programmeData) return <div>Programme data not found</div>;

  const levels = ["100", "200", "300", "400"];

  const gradeColors: Record<string, string> = {
    A: "bg-emerald-50 text-emerald-600 border-emerald-200 dark:bg-emerald-900/20 dark:text-emerald-400 dark:border-emerald-800",
    B: "bg-sky-50 text-sky-600 border-sky-200 dark:bg-sky-900/20 dark:text-sky-400 dark:border-sky-800",
    C: "bg-amber-50 text-amber-600 border-amber-200 dark:bg-amber-900/20 dark:text-amber-400 dark:border-amber-800",
    D: "bg-orange-50 text-orange-600 border-orange-200 dark:bg-orange-900/20 dark:text-orange-400 dark:border-orange-800",
    E: "bg-rose-50 text-rose-500 border-rose-200 dark:bg-rose-900/20 dark:text-rose-400 dark:border-rose-800",
    F: "bg-red-50 text-red-600 border-red-200 dark:bg-red-900/20 dark:text-red-400 dark:border-red-800",
  };

  const ResultTable = ({ courses }: { courses: any[] }) => (
    <div className="rounded-lg overflow-hidden border border-slate-100 dark:border-slate-800">
      <Table>
        <TableHeader>
          <TableRow className="bg-slate-50 dark:bg-slate-800/60 hover:bg-slate-50 dark:hover:bg-slate-800/60">
            <TableHead className="text-xs font-semibold tracking-widest uppercase text-slate-400 dark:text-slate-500 py-3 w-[110px]">
              Code
            </TableHead>
            <TableHead className="text-xs font-semibold tracking-widest uppercase text-slate-400 dark:text-slate-500 py-3 hidden md:table-cell">
              Course Title
            </TableHead>
            <TableHead className="text-xs font-semibold tracking-widest uppercase text-slate-400 dark:text-slate-500 py-3 w-[60px] text-center">
              Units
            </TableHead>
            <TableHead className="text-xs font-semibold tracking-widest uppercase text-slate-400 dark:text-slate-500 py-3 w-[120px]">
              Grade
            </TableHead>
            <TableHead className="text-xs font-semibold tracking-widest uppercase text-slate-400 dark:text-slate-500 py-3 w-[80px] text-center">
              Points
            </TableHead>
            <TableHead className="w-[50px]" />
          </TableRow>
        </TableHeader>
        <TableBody>
          {courses.map((course) => {
            const gradePoint = grades[course.code];
            const gradeLetter =
              gradePoint !== undefined
                ? gradePoint === 5
                  ? "A"
                  : gradePoint === 4
                    ? "B"
                    : gradePoint === 3
                      ? "C"
                      : gradePoint === 2
                        ? "D"
                        : gradePoint === 1
                          ? "E"
                          : "F"
                : undefined;

            return (
              <TableRow
                key={course.code}
                className="border-slate-100 dark:border-slate-800 hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors"
              >
                <TableCell className="py-3.5">
                  <div className="flex flex-col">
                    <span className="font-mono text-sm font-semibold text-[#379C94]">
                      {course.code}
                    </span>
                    <span className="md:hidden text-xs text-slate-400 dark:text-slate-500 truncate w-32 mt-0.5">
                      {course.title}
                    </span>
                  </div>
                </TableCell>
                <TableCell className="hidden md:table-cell text-sm text-slate-700 dark:text-slate-300 font-medium py-3.5">
                  {course.title}
                </TableCell>
                <TableCell className="py-3.5 text-center">
                  <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-semibold text-xs">
                    {course.units}
                  </span>
                </TableCell>
                <TableCell className="py-3.5">
                  <Select
                    value={gradeLetter || ""}
                    onValueChange={(val) =>
                      handleGradeChange(course.code, getGradePoint(val))
                    }
                    disabled={savingCourse === course.code}
                  >
                    <SelectTrigger
                      className={`h-8 w-[90px] text-sm font-semibold border transition-colors ${
                        gradeLetter
                          ? gradeColors[gradeLetter]
                          : "border-slate-200 dark:border-slate-700 text-slate-400"
                      }`}
                    >
                      <SelectValue placeholder="—" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="A">A (5)</SelectItem>
                      <SelectItem value="B">B (4)</SelectItem>
                      <SelectItem value="C">C (3)</SelectItem>
                      <SelectItem value="D">D (2)</SelectItem>
                      <SelectItem value="F">F (0)</SelectItem>
                    </SelectContent>
                  </Select>
                </TableCell>
                <TableCell className="py-3.5 text-center">
                  {gradePoint !== undefined && (
                    <span className="inline-flex items-center justify-center min-w-[2rem] px-2 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-mono font-semibold text-xs">
                      {gradePoint * parseInt(course.units)}
                    </span>
                  )}
                </TableCell>
                <TableCell className="py-3.5">
                  {gradePoint !== undefined && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleGradeChange(course.code, -1)}
                      disabled={savingCourse === course.code}
                      className="h-8 w-8 p-0 text-slate-300 dark:text-slate-600 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                      title="Delete grade"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  )}
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );

  const semesterConfig = [
    {
      key: "Harmattan",
      label: "Harmattan Semester",
      icon: Zap,
      iconBg: "bg-amber-50 dark:bg-amber-900/20",
      iconColor: "text-amber-500",
      accentBar: "bg-gradient-to-b from-amber-400 to-orange-400",
      delay: 0.1,
    },
    {
      key: "Rain",
      label: "Rain Semester",
      icon: Bookmark,
      iconBg: "bg-sky-50 dark:bg-sky-900/20",
      iconColor: "text-sky-500",
      accentBar: "bg-gradient-to-b from-sky-400 to-cyan-400",
      delay: 0.2,
    },
    {
      key: "Electives",
      label: "Electives",
      icon: Award,
      iconBg: "bg-[#379C94]/10",
      iconColor: "text-[#379C94]",
      accentBar: "bg-gradient-to-b from-[#379C94] to-teal-400",
      delay: 0.3,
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
              <BookOpen className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100 tracking-tight">
                Result Entry
              </h1>
              <p className="text-sm text-slate-500 dark:text-slate-400 font-medium mt-0.5">
                Enter your grades to calculate GPA / CGPA and track academic
                progress
              </p>
            </div>
          </div>
        </motion.div>

        {/* Tabs */}
        <Tabs defaultValue={user.level} className="w-full">
          <TabsList className="grid w-full grid-cols-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700/70 p-1 rounded-xl shadow-sm h-auto gap-1">
            {levels.map((lvl) => (
              <TabsTrigger
                key={lvl}
                value={lvl}
                className="rounded-lg py-2 text-sm font-semibold text-slate-500 dark:text-slate-400 transition-all
                  data-[state=active]:bg-[#379C94] data-[state=active]:text-white data-[state=active]:shadow-md data-[state=active]:shadow-[#379C94]/25"
              >
                <span className="hidden sm:inline">Level </span>
                {lvl}
              </TabsTrigger>
            ))}
          </TabsList>

          {levels.map((lvl) => {
            const levelData = programmeData.levels[lvl];
            return (
              <TabsContent key={lvl} value={lvl} className="space-y-4 mt-5">
                {levelData ? (
                  <>
                    {semesterConfig.map(
                      ({
                        key,
                        label,
                        icon: Icon,
                        iconBg,
                        iconColor,
                        accentBar,
                        delay,
                      }) => {
                        const courses = levelData[key];
                        if (!courses) return null;
                        return (
                          <motion.div
                            key={key}
                            initial={{ opacity: 0, y: 18 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                              delay,
                              duration: 0.35,
                              ease: "easeOut",
                            }}
                          >
                            <Card className="relative overflow-hidden border border-slate-200/80 dark:border-slate-700/60 bg-white dark:bg-slate-900 shadow-sm hover:shadow-md transition-shadow duration-300">
                              <div
                                className={`absolute left-0 top-0 bottom-0 w-[3px] ${accentBar}`}
                              />
                              <CardHeader className="pb-3 pt-5 px-6">
                                <CardTitle className="flex items-center gap-3 text-base">
                                  <div
                                    className={`p-2 rounded-lg ${iconBg} flex-shrink-0`}
                                  >
                                    <Icon className={`h-4 w-4 ${iconColor}`} />
                                  </div>
                                  <span className="font-semibold text-slate-700 dark:text-slate-200">
                                    {label}
                                  </span>
                                  <span className="ml-auto text-xs font-medium text-slate-400 dark:text-slate-500 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-full">
                                    {courses.length} course
                                    {courses.length !== 1 ? "s" : ""}
                                  </span>
                                </CardTitle>
                              </CardHeader>
                              <CardContent className="px-6 pb-5">
                                <ResultTable courses={courses} />
                              </CardContent>
                            </Card>
                          </motion.div>
                        );
                      },
                    )}
                  </>
                ) : (
                  <motion.div
                    className="flex flex-col items-center justify-center py-20 text-center"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    <div className="p-4 rounded-full bg-slate-100 dark:bg-slate-800 mb-4">
                      <GraduationCap className="h-8 w-8 text-slate-300 dark:text-slate-600" />
                    </div>
                    <p className="text-slate-400 dark:text-slate-500 font-medium">
                      No data available for this level
                    </p>
                  </motion.div>
                )}
              </TabsContent>
            );
          })}
        </Tabs>
      </div>
    </Layout>
  );
}
