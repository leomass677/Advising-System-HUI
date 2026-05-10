import Layout from "@/components/layout";
import { useApp } from "@/lib/store";
import { CoursesSkeleton } from "@/components/skeletons";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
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
import { BookOpen, Bookmark, Zap, Award, GraduationCap } from "lucide-react";
import { motion } from "framer-motion";

export default function CoursesPage() {
  const { user, curriculum, isLoading } = useApp();

  if (isLoading)
    return (
      <Layout>
        <CoursesSkeleton />
      </Layout>
    );
  if (!user) return null;

  const programmeData = curriculum.programmes.find(
    (p: any) => p.code === user.programme,
  );
  if (!programmeData) return <div>Programme data not found</div>;

  const levels = ["100", "200", "300", "400"];

  const CourseTable = ({ courses }: { courses: any[] }) => (
    <div className="rounded-lg overflow-hidden border border-slate-100 dark:border-slate-800">
      <Table>
        <TableHeader>
          <TableRow className="bg-slate-50 dark:bg-slate-800/60 hover:bg-slate-50 dark:hover:bg-slate-800/60">
            <TableHead className="w-[110px] text-xs font-semibold tracking-widest uppercase text-slate-400 dark:text-slate-500 py-3">
              Code
            </TableHead>
            <TableHead className="text-xs font-semibold tracking-widest uppercase text-slate-400 dark:text-slate-500 py-3">
              Course Title
            </TableHead>
            <TableHead className="w-[80px] text-xs font-semibold tracking-widest uppercase text-slate-400 dark:text-slate-500 py-3 text-center">
              Units
            </TableHead>
            <TableHead className="w-[110px] text-xs font-semibold tracking-widest uppercase text-slate-400 dark:text-slate-500 py-3">
              Status
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {courses.map((course, i) => (
            <TableRow
              key={course.code}
              className="border-slate-100 dark:border-slate-800 hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors"
            >
              <TableCell className="font-mono text-sm font-semibold text-[#379C94] py-3.5">
                {course.code}
              </TableCell>
              <TableCell className="text-sm text-slate-700 dark:text-slate-300 font-medium py-3.5">
                {course.title}
              </TableCell>
              <TableCell className="text-sm text-center py-3.5">
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-semibold text-xs">
                  {course.units}
                </span>
              </TableCell>
              <TableCell className="py-3.5">
                <Badge
                  variant={
                    course.status === "C"
                      ? "default"
                      : course.status === "R"
                        ? "secondary"
                        : "outline"
                  }
                  className={
                    course.status === "C"
                      ? "bg-[#379C94]/10 text-[#379C94] border border-[#379C94]/20 hover:bg-[#379C94]/15 font-medium text-xs"
                      : course.status === "R"
                        ? "bg-violet-50 dark:bg-violet-900/20 text-violet-600 dark:text-violet-400 border border-violet-200 dark:border-violet-800 font-medium text-xs"
                        : "text-slate-500 border-slate-200 dark:border-slate-700 font-medium text-xs"
                  }
                >
                  {course.status === "C"
                    ? "Core"
                    : course.status === "R"
                      ? "Required"
                      : "Elective"}
                </Badge>
              </TableCell>
            </TableRow>
          ))}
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
          {/* Subtle decorative accent */}
          <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#379C94] via-teal-400 to-cyan-300 rounded-t-2xl" />
          <div className="absolute -right-12 -top-12 w-48 h-48 rounded-full bg-[#379C94]/5 blur-2xl pointer-events-none" />

          <div className="flex items-center gap-4 relative">
            <div className="flex-shrink-0 p-3.5 rounded-xl bg-[#379C94] text-white shadow-lg shadow-[#379C94]/20">
              <BookOpen className="h-6 w-6" />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-0.5">
                <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100 tracking-tight">
                  Course Catalog
                </h1>
              </div>
              <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">
                {programmeData.name}
                <span className="mx-2 text-slate-300 dark:text-slate-600">
                  ·
                </span>
                <span className="font-mono text-[#379C94] text-xs bg-[#379C94]/8 px-1.5 py-0.5 rounded">
                  {programmeData.code}
                </span>
              </p>
            </div>
          </div>
        </motion.div>

        {/* Courses by Level */}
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
                            <Card className="overflow-hidden border border-slate-200/80 dark:border-slate-700/60 bg-white dark:bg-slate-900 shadow-sm hover:shadow-md transition-shadow duration-300">
                              {/* Vertical accent bar */}
                              <div
                                className={`absolute left-0 top-0 bottom-0 w-[3px] ${accentBar} rounded-l-xl`}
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
                                <CourseTable courses={courses} />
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
                      No courses available for this level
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
