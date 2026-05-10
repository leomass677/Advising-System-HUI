import Layout from "@/components/layout";
import { useApp } from "@/lib/store";
import { ResourcesSkeleton } from "@/components/skeletons";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  FileText,
  ExternalLink,
  Video,
  Download,
  Shield,
  Cpu,
  Code2,
  Globe,
  BookOpen,
  Cloud,
  Wrench,
  Container,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function ResourcesPage() {
  const { user, isLoading } = useApp();

  if (isLoading)
    return (
      <Layout>
        <ResourcesSkeleton />
      </Layout>
    );
  if (!user) return null;

  const resources = [
    {
      id: 1,
      title: "Student Handbook 2024/2025",
      type: "PDF",
      category: "General",
      programme: ["SEN", "CYB", "CMP"],
      level: "All",
      size: "2.4 MB",
      url: "https://www.alhikmah.edu.ng",
    },
    {
      id: 2,
      title: "Academic Calendar 2024/2025",
      type: "PDF",
      category: "General",
      programme: ["SEN", "CYB", "CMP"],
      level: "All",
      size: "1.1 MB",
      url: "https://www.alhikmah.edu.ng/calendar",
    },
    {
      id: 3,
      title: "Library E-Resources Access",
      type: "Link",
      category: "General",
      programme: ["SEN", "CYB", "CMP"],
      level: "All",
      url: "https://www.alhikmah.edu.ng/library",
    },
    {
      id: 4,
      title: "Stack Overflow",
      type: "Link",
      category: "General",
      programme: ["SEN", "CYB", "CMP"],
      level: "All",
      url: "https://stackoverflow.com",
    },
    {
      id: 5,
      title: "GitHub Student Developer Pack",
      type: "Link",
      category: "Tools",
      programme: ["SEN", "CYB", "CMP"],
      level: "All",
      url: "https://education.github.com/pack",
    },
    {
      id: 6,
      title: "Introduction to Java Programming",
      type: "Video",
      category: "Programming",
      programme: ["SEN", "CYB", "CMP"],
      level: "100",
      duration: "45 mins",
      url: "https://www.youtube.com/watch?v=eIrMbAQSU34",
    },
    {
      id: 7,
      title: "Python for Beginners - Full Course",
      type: "Video",
      category: "Programming",
      programme: ["SEN", "CYB", "CMP"],
      level: "100",
      duration: "6 hrs",
      url: "https://www.youtube.com/watch?v=kqtD5dpn9C8",
    },
    {
      id: 8,
      title: "C++ Programming Masterclass",
      type: "Video",
      category: "Programming",
      programme: ["SEN", "CYB", "CMP"],
      level: "200",
      duration: "31 hrs",
      url: "https://www.youtube.com/watch?v=vLnPwxZdW4Y",
    },
    {
      id: 9,
      title: "JavaScript Modern ES6+ Guide",
      type: "PDF",
      category: "Programming",
      programme: ["SEN", "CYB", "CMP"],
      level: "200",
      size: "2.1 MB",
      url: "https://exploringjs.com/es6/downloads/exploring-es6.pdf",
    },
    {
      id: 10,
      title: "LeetCode - Coding Interview Practice",
      type: "Link",
      category: "Programming",
      programme: ["SEN", "CYB", "CMP"],
      level: "300",
      url: "https://leetcode.com",
    },
    {
      id: 11,
      title: "Data Structures & Algorithms Notes",
      type: "PDF",
      category: "CS Core",
      programme: ["CMP", "SEN", "CYB"],
      level: "200",
      size: "1.8 MB",
      url: "https://www.cs.bham.ac.uk/~jxb/DSA/dsa.pdf",
    },
    {
      id: 12,
      title: "Operating Systems Concepts",
      type: "PDF",
      category: "CS Core",
      programme: ["CMP", "SEN", "CYB"],
      level: "200",
      size: "3.5 MB",
      url: "https://www.os-book.com/OS9/slide-dir/index.html",
    },
    {
      id: 13,
      title: "Database Management Systems Textbook",
      type: "PDF",
      category: "CS Core",
      programme: ["CMP", "SEN", "CYB"],
      level: "200",
      size: "3.2 MB",
      url: "https://pages.cs.wisc.edu/~dbbook/openAccess/thirdEdition/solutions/ans3ed-oddonly.pdf",
    },
    {
      id: 14,
      title: "Computer Networks - Kurose & Ross",
      type: "PDF",
      category: "CS Core",
      programme: ["CMP", "CYB"],
      level: "300",
      size: "6.1 MB",
      url: "https://gaia.cs.umass.edu/kurose_ross/ppt.htm",
    },
    {
      id: 15,
      title: "Computer Organization & Architecture",
      type: "PDF",
      category: "CS Core",
      programme: ["CMP"],
      level: "200",
      size: "4.7 MB",
      url: "https://www.cse.iitm.ac.in/~vplab/courses/CA_Lecture_Slides/CA_01_Intro.pdf",
    },
    {
      id: 16,
      title: "Discrete Mathematics for CS",
      type: "PDF",
      category: "CS Core",
      programme: ["CMP", "SEN", "CYB"],
      level: "100",
      size: "2.9 MB",
      url: "https://courses.csail.mit.edu/6.042/spring17/mcs.pdf",
    },
    {
      id: 17,
      title: "Software Engineering Roadmap",
      type: "Link",
      category: "SEN",
      programme: ["SEN"],
      level: "300",
      url: "https://roadmap.sh/software-architect",
    },
    {
      id: 18,
      title: "Clean Code Principles - Robert Martin",
      type: "PDF",
      category: "SEN",
      programme: ["SEN", "CMP"],
      level: "200",
      size: "1.5 MB",
      url: "https://www.investigatii.md/uploads/resurse/Clean_Code.pdf",
    },
    {
      id: 19,
      title: "Design Patterns - Gang of Four",
      type: "PDF",
      category: "SEN",
      programme: ["SEN", "CMP"],
      level: "300",
      size: "4.2 MB",
      url: "https://www.uml.org.cn/c++/pdf/DesignPatterns.pdf",
    },
    {
      id: 20,
      title: "Agile Methodology Handbook",
      type: "PDF",
      category: "SEN",
      programme: ["SEN", "CMP"],
      level: "200",
      size: "1.9 MB",
      url: "https://www.agilealliance.org/wp-content/uploads/2017/05/AgileManifesto.pdf",
    },
    {
      id: 21,
      title: "System Design Primer",
      type: "Link",
      category: "SEN",
      programme: ["SEN", "CMP"],
      level: "400",
      url: "https://github.com/donnemartin/system-design-primer",
    },
    {
      id: 22,
      title: "DevOps Roadmap 2024",
      type: "Link",
      category: "SEN",
      programme: ["SEN"],
      level: "300",
      url: "https://roadmap.sh/devops",
    },
    {
      id: 23,
      title: "Cybersecurity Threat Landscape 2024",
      type: "PDF",
      category: "CYB",
      programme: ["CYB"],
      level: "300",
      size: "5.1 MB",
      url: "https://www.enisa.europa.eu/publications/enisa-threat-landscape-2020/@@download/fullReport",
    },
    {
      id: 24,
      title: "Ethical Hacking Course",
      type: "Video",
      category: "CYB",
      programme: ["CYB"],
      level: "300",
      duration: "15 hrs",
      url: "https://www.youtube.com/watch?v=3Kq1MIfTWCE",
    },
    {
      id: 25,
      title: "OWASP Top 10 Web Application Security Risks",
      type: "PDF",
      category: "CYB",
      programme: ["CYB", "SEN"],
      level: "200",
      size: "1.2 MB",
      url: "https://owasp.org/www-project-top-ten/2017/OWASP_Top_10-2017.pdf",
    },
    {
      id: 26,
      title: "TryHackMe - Hands-on Cybersecurity Training",
      type: "Link",
      category: "CYB",
      programme: ["CYB"],
      level: "All",
      url: "https://tryhackme.com",
    },
    {
      id: 27,
      title: "Cryptography & Network Security Textbook",
      type: "PDF",
      category: "CYB",
      programme: ["CYB"],
      level: "300",
      size: "8.3 MB",
      url: "https://www.cse.iitk.ac.in/users/dheeraj/cs425/lecture01.pdf",
    },
    {
      id: 28,
      title: "Kali Linux Tutorial for Beginners",
      type: "Video",
      category: "CYB",
      programme: ["CYB"],
      level: "200",
      duration: "2 hrs",
      url: "https://www.youtube.com/watch?v=lZAoFs75_cs",
    },
    {
      id: 29,
      title: "NIST Cybersecurity Framework",
      type: "PDF",
      category: "CYB",
      programme: ["CYB"],
      level: "400",
      size: "2.4 MB",
      url: "https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.04162018.pdf",
    },
    {
      id: 30,
      title: "PortSwigger Web Security Academy",
      type: "Link",
      category: "CYB",
      programme: ["CYB", "SEN"],
      level: "300",
      url: "https://portswigger.net/web-security",
    },
    {
      id: 31,
      title: "HTML & CSS Full Course",
      type: "Video",
      category: "Web Tech",
      programme: ["SEN", "CYB", "CMP"],
      level: "100",
      duration: "2 hrs",
      url: "https://www.youtube.com/watch?v=pQN-pnXPaVg",
    },
    {
      id: 32,
      title: "React.js Tutorial for Beginners",
      type: "Video",
      category: "Web Tech",
      programme: ["SEN", "CMP"],
      level: "300",
      duration: "8 hrs",
      url: "https://www.youtube.com/watch?v=bMknfKXIFA8",
    },
    {
      id: 33,
      title: "W3Schools Web Tutorials",
      type: "Link",
      category: "Web Tech",
      programme: ["SEN", "CYB", "CMP"],
      level: "All",
      url: "https://www.w3schools.com",
    },
    {
      id: 34,
      title: "MDN Web Docs",
      type: "Link",
      category: "Web Tech",
      programme: ["SEN", "CYB", "CMP"],
      level: "All",
      url: "https://developer.mozilla.org",
    },
    {
      id: 35,
      title: "Node.js Backend Development",
      type: "Video",
      category: "Web Tech",
      programme: ["SEN", "CMP"],
      level: "300",
      duration: "3 hrs",
      url: "https://www.youtube.com/watch?v=RLtyhwFtXQA",
    },
    {
      id: 36,
      title: "GitHub - Version Control",
      type: "Link",
      category: "Tools",
      programme: ["SEN", "CYB", "CMP"],
      level: "All",
      url: "https://github.com",
    },
    {
      id: 37,
      title: "VS Code Editor",
      type: "Link",
      category: "Tools",
      programme: ["SEN", "CYB", "CMP"],
      level: "All",
      url: "https://code.visualstudio.com",
    },
    {
      id: 38,
      title: "Git & GitHub Complete Guide",
      type: "Video",
      category: "Tools",
      programme: ["SEN", "CYB", "CMP"],
      level: "200",
      duration: "1 hr",
      url: "https://www.youtube.com/watch?v=RGOj5yH7evk",
    },
    {
      id: 39,
      title: "Docker & Containers Tutorial",
      type: "Video",
      category: "DevOps",
      programme: ["SEN", "CMP"],
      level: "300",
      duration: "2 hrs",
      url: "https://www.youtube.com/watch?v=pTFZFxd4hOI",
    },
    {
      id: 40,
      title: "AWS Cloud Practitioner Essentials",
      type: "PDF",
      category: "Cloud",
      programme: ["SEN", "CYB"],
      level: "300",
      size: "6.7 MB",
      url: "https://d1.awsstatic.com/training-and-certification/docs-cloud-practitioner/AWS-Certified-Cloud-Practitioner_Exam-Guide.pdf",
    },
    {
      id: 41,
      title: "Azure Security Best Practices",
      type: "PDF",
      category: "Cloud",
      programme: ["CYB", "SEN"],
      level: "400",
      size: "3.2 MB",
      url: "https://docs.microsoft.com/en-us/azure/security/fundamentals/best-practices-and-patterns",
    },
  ];

  const filteredResources = resources.filter(
    (r) =>
      r.programme.includes(user.programme) &&
      (r.level === "All" ||
        r.level === user.level ||
        parseInt(r.level) < parseInt(user.level)),
  );

  const categoryConfig: Record<
    string,
    {
      icon: any;
      iconBg: string;
      iconColor: string;
      accentBar: string;
      badgeBg: string;
      badgeText: string;
    }
  > = {
    General: {
      icon: BookOpen,
      iconBg: "bg-slate-100 dark:bg-slate-800",
      iconColor: "text-slate-500",
      accentBar: "bg-gradient-to-b from-slate-400 to-slate-300",
      badgeBg: "bg-slate-100 dark:bg-slate-800",
      badgeText: "text-slate-600 dark:text-slate-400",
    },
    Programming: {
      icon: Code2,
      iconBg: "bg-indigo-50 dark:bg-indigo-900/20",
      iconColor: "text-indigo-500",
      accentBar: "bg-gradient-to-b from-indigo-400 to-violet-400",
      badgeBg: "bg-indigo-50 dark:bg-indigo-900/20",
      badgeText: "text-indigo-600 dark:text-indigo-400",
    },
    "CS Core": {
      icon: Cpu,
      iconBg: "bg-violet-50 dark:bg-violet-900/20",
      iconColor: "text-violet-500",
      accentBar: "bg-gradient-to-b from-violet-400 to-purple-400",
      badgeBg: "bg-violet-50 dark:bg-violet-900/20",
      badgeText: "text-violet-600 dark:text-violet-400",
    },
    "Web Tech": {
      icon: Globe,
      iconBg: "bg-emerald-50 dark:bg-emerald-900/20",
      iconColor: "text-emerald-500",
      accentBar: "bg-gradient-to-b from-emerald-400 to-teal-400",
      badgeBg: "bg-emerald-50 dark:bg-emerald-900/20",
      badgeText: "text-emerald-600 dark:text-emerald-400",
    },
    Tools: {
      icon: Wrench,
      iconBg: "bg-amber-50 dark:bg-amber-900/20",
      iconColor: "text-amber-500",
      accentBar: "bg-gradient-to-b from-amber-400 to-orange-400",
      badgeBg: "bg-amber-50 dark:bg-amber-900/20",
      badgeText: "text-amber-600 dark:text-amber-400",
    },
    SEN: {
      icon: Code2,
      iconBg: "bg-sky-50 dark:bg-sky-900/20",
      iconColor: "text-sky-500",
      accentBar: "bg-gradient-to-b from-sky-400 to-cyan-400",
      badgeBg: "bg-sky-50 dark:bg-sky-900/20",
      badgeText: "text-sky-600 dark:text-sky-400",
    },
    CYB: {
      icon: Shield,
      iconBg: "bg-red-50 dark:bg-red-900/20",
      iconColor: "text-red-500",
      accentBar: "bg-gradient-to-b from-red-400 to-rose-400",
      badgeBg: "bg-red-50 dark:bg-red-900/20",
      badgeText: "text-red-600 dark:text-red-400",
    },
    DevOps: {
      icon: Container,
      iconBg: "bg-orange-50 dark:bg-orange-900/20",
      iconColor: "text-orange-500",
      accentBar: "bg-gradient-to-b from-orange-400 to-amber-400",
      badgeBg: "bg-orange-50 dark:bg-orange-900/20",
      badgeText: "text-orange-600 dark:text-orange-400",
    },
    Cloud: {
      icon: Cloud,
      iconBg: "bg-[#379C94]/10",
      iconColor: "text-[#379C94]",
      accentBar: "bg-gradient-to-b from-[#379C94] to-teal-400",
      badgeBg: "bg-[#379C94]/10",
      badgeText: "text-[#379C94]",
    },
  };

  const typeConfig: Record<
    string,
    { icon: any; iconColor: string; label: string }
  > = {
    PDF: { icon: FileText, iconColor: "text-red-400", label: "Download PDF" },
    Video: { icon: Video, iconColor: "text-blue-400", label: "Watch Video" },
    Link: {
      icon: ExternalLink,
      iconColor: "text-emerald-400",
      label: "Visit Link",
    },
  };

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
          <div className="relative flex items-start justify-between">
            <div className="flex items-center gap-4">
              <div className="flex-shrink-0 p-3.5 rounded-xl bg-[#379C94] text-white shadow-lg shadow-[#379C94]/20">
                <BookOpen className="h-6 w-6" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100 tracking-tight">
                  Resource Hub
                </h1>
                <p className="text-sm text-slate-500 dark:text-slate-400 font-medium mt-0.5">
                  Study materials and guidelines for your {user.programmeName}{" "}
                  programme
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 self-center">
              <Badge variant="outline" className="text-xs font-semibold">
                {user.programme}
              </Badge>
              <Badge variant="secondary" className="text-xs font-semibold">
                Level {user.level}
              </Badge>
            </div>
          </div>
        </motion.div>

        {/* Resource count */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500">
            {filteredResources.length} resources available
          </span>
        </div>

        {/* Resource Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredResources.map((resource, i) => {
            const cat =
              categoryConfig[resource.category] ?? categoryConfig["General"];
            const CatIcon = cat.icon;
            const typeInfo = typeConfig[resource.type];
            const TypeIcon = typeInfo.icon;
            const ActionIcon =
              resource.type === "Link"
                ? ExternalLink
                : resource.type === "Video"
                  ? Video
                  : Download;

            return (
              <motion.div
                key={resource.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min(i * 0.03, 0.4), duration: 0.3 }}
              >
                <Card className="relative overflow-hidden border border-slate-200/80 dark:border-slate-700/60 bg-white dark:bg-slate-900 shadow-sm hover:shadow-md transition-shadow h-full flex flex-col">
                  <div
                    className={`absolute left-0 top-0 bottom-0 w-[3px] ${cat.accentBar}`}
                  />

                  <CardHeader className="pb-2 pt-4 px-5">
                    <div className="flex items-center justify-between mb-2">
                      {/* Category badge */}
                      <div
                        className={`flex items-center gap-1.5 px-2 py-1 rounded-md ${cat.badgeBg}`}
                      >
                        <CatIcon className={`h-3 w-3 ${cat.iconColor}`} />
                        <span
                          className={`text-xs font-semibold ${cat.badgeText}`}
                        >
                          {resource.category}
                        </span>
                      </div>
                      {/* Type icon */}
                      <TypeIcon className={`h-4 w-4 ${typeInfo.iconColor}`} />
                    </div>
                    <CardTitle className="text-sm font-semibold text-slate-700 dark:text-slate-200 leading-snug line-clamp-2">
                      {resource.title}
                    </CardTitle>
                  </CardHeader>

                  <CardContent className="px-5 pb-4 mt-auto">
                    <p className="text-xs text-slate-400 dark:text-slate-500 mb-3">
                      {resource.type === "PDF"
                        ? resource.size
                        : resource.type === "Video"
                          ? resource.duration
                          : "External Resource"}
                      {resource.level !== "All" && (
                        <span className="ml-2 font-mono">
                          · Level {resource.level}
                        </span>
                      )}
                    </p>
                    <Button
                      size="sm"
                      variant="outline"
                      className="w-full gap-2 text-xs border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-[#379C94] hover:text-white hover:border-[#379C94] transition-all"
                      onClick={() => window.open(resource.url, "_blank")}
                    >
                      <ActionIcon className="h-3.5 w-3.5" />
                      {typeInfo.label}
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </Layout>
  );
}
