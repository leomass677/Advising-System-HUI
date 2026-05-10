import Layout from "@/components/layout";
import { useApp } from "@/lib/store";
import { AdvisorSkeleton } from "@/components/skeletons";
import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Send,
  Bot,
  User,
  Sparkles,
  Brain,
  Zap,
  MessageCircle,
  Lightbulb,
  Target,
  BarChart3,
  Clock,
  TrendingUp,
  ArrowRight,
} from "lucide-react";
import { AIAdvisorDashboard } from "@/components/ai-advisor-dashboard";
import { motion } from "framer-motion";

interface Message {
  id: number;
  role: "user" | "assistant";
  content: string;
}

export default function AdvisorPage() {
  const { user, curriculum, isLoading } = useApp();

  if (isLoading)
    return (
      <Layout>
        <AdvisorSkeleton />
      </Layout>
    );
  if (!user) return null;

  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      role: "assistant",
      content: `Hello ${user?.name ? user.name.split(" ")[0] : "Student"}! I'm your AI Academic Advisor. I can help you with questions about your courses, graduation requirements, or general academic advice. What's on your mind today?`,
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now(),
      role: "user",
      content: input,
    };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    setTimeout(
      () => {
        const response = generateResponse(input, user, curriculum);
        const aiMessage: Message = {
          id: Date.now() + 1,
          role: "assistant",
          content: response,
        };
        setMessages((prev) => [...prev, aiMessage]);
        setIsTyping(false);
      },
      1000 + Math.random() * 1000,
    );
  };

  const stats = [
    {
      icon: MessageCircle,
      label: "Messages",
      value: messages.length,
      color: "text-[#379C94]",
      bg: "bg-[#379C94]/10",
    },
    {
      icon: Brain,
      label: "AI Predictions",
      value: "3",
      color: "text-violet-500",
      bg: "bg-violet-50 dark:bg-violet-900/20",
    },
    {
      icon: TrendingUp,
      label: "Analysis",
      value: "Active",
      color: "text-emerald-500",
      bg: "bg-emerald-50 dark:bg-emerald-900/20",
    },
    {
      icon: Zap,
      label: "Insights",
      value: "Live",
      color: "text-amber-500",
      bg: "bg-amber-50 dark:bg-amber-900/20",
    },
  ];

  const insights = [
    {
      icon: TrendingUp,
      title: "Performance Trend",
      description: "Your GPA is trending upward",
      iconBg: "bg-emerald-50 dark:bg-emerald-900/20",
      iconColor: "text-emerald-500",
    },
    {
      icon: Target,
      title: "Graduation Path",
      description: "On track for on-time graduation",
      iconBg: "bg-sky-50 dark:bg-sky-900/20",
      iconColor: "text-sky-500",
    },
    {
      icon: Zap,
      title: "Course Recommendation",
      description: "Consider advanced electives this semester",
      iconBg: "bg-amber-50 dark:bg-amber-900/20",
      iconColor: "text-amber-500",
    },
    {
      icon: Clock,
      title: "Study Recommendation",
      description: "Allocate 25 hours/week for optimal performance",
      iconBg: "bg-violet-50 dark:bg-violet-900/20",
      iconColor: "text-violet-500",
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
              <Brain className="h-6 w-6" />
            </div>
            <div>
              <div className="flex items-center gap-2.5">
                <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100 tracking-tight">
                  AI Academic Advisor
                </h1>
                <Badge className="bg-[#379C94]/10 text-[#379C94] border border-[#379C94]/20 text-xs font-medium">
                  <Sparkles className="h-3 w-3 mr-1" /> Powered by XGBoost
                </Badge>
              </div>
              <p className="text-sm text-slate-500 dark:text-slate-400 font-medium mt-0.5">
                Personalized academic guidance with AI-powered analytics
              </p>
            </div>
          </div>
        </motion.div>

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.1 }}
          className="grid gap-4 grid-cols-2 md:grid-cols-4"
        >
          {stats.map(({ icon: Icon, label, value, color, bg }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.07 }}
            >
              <Card className="border border-slate-200/80 dark:border-slate-700/60 bg-white dark:bg-slate-900 shadow-sm">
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
                        className={`text-xl font-bold ${color}`}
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
            </motion.div>
          ))}
        </motion.div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Chat */}
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
          >
            <div className="h-[640px] flex flex-col rounded-2xl border border-slate-200/80 dark:border-slate-700/60 bg-white dark:bg-slate-900 shadow-sm overflow-hidden">
              {/* Chat Header */}
              <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center gap-3 bg-white dark:bg-slate-900">
                <div className="p-2 rounded-lg bg-[#379C94]/10">
                  <MessageCircle className="h-4 w-4 text-[#379C94]" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-slate-700 dark:text-slate-200 text-sm">
                    Chat with Advisor
                  </h3>
                  <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">
                    {user?.name
                      ? `Hi ${user.name.split(" ")[0]}!`
                      : "Ask me anything"}{" "}
                    — ask about courses, GPA, or graduation
                  </p>
                </div>
                <Badge className="bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800 text-xs">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-1.5 inline-block animate-pulse" />
                  Live
                </Badge>
              </div>

              {/* Messages */}
              <ScrollArea className="flex-1 px-5 py-4">
                <div className="space-y-4">
                  {messages.map((m, idx) => (
                    <motion.div
                      key={m.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.25,
                        delay:
                          idx > messages.length - 3
                            ? (idx - messages.length + 3) * 0.08
                            : 0,
                      }}
                      className={`flex gap-2.5 ${m.role === "user" ? "justify-end" : "justify-start"}`}
                    >
                      {m.role === "assistant" && (
                        <div className="h-8 w-8 rounded-full bg-[#379C94] flex items-center justify-center flex-shrink-0 shadow-sm shadow-[#379C94]/20">
                          <Bot size={14} className="text-white" />
                        </div>
                      )}
                      <div
                        className={`rounded-2xl px-4 py-2.5 max-w-xs text-sm leading-relaxed whitespace-pre-wrap ${
                          m.role === "user"
                            ? "bg-[#379C94] text-white rounded-br-sm font-medium shadow-sm shadow-[#379C94]/20"
                            : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 rounded-bl-sm border border-slate-200 dark:border-slate-700"
                        }`}
                      >
                        {m.content}
                      </div>
                      {m.role === "user" && (
                        <div className="h-8 w-8 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center flex-shrink-0">
                          <User
                            size={14}
                            className="text-slate-500 dark:text-slate-400"
                          />
                        </div>
                      )}
                    </motion.div>
                  ))}

                  {/* Typing indicator */}
                  {isTyping && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex gap-2.5 justify-start"
                    >
                      <div className="h-8 w-8 rounded-full bg-[#379C94] flex items-center justify-center flex-shrink-0">
                        <Bot size={14} className="text-white" />
                      </div>
                      <div className="bg-slate-100 dark:bg-slate-800 rounded-2xl rounded-bl-sm px-4 py-3 flex items-center gap-1.5 border border-slate-200 dark:border-slate-700">
                        <div className="w-1.5 h-1.5 bg-[#379C94] rounded-full animate-bounce [animation-delay:-0.3s]" />
                        <div className="w-1.5 h-1.5 bg-[#379C94] rounded-full animate-bounce [animation-delay:-0.15s]" />
                        <div className="w-1.5 h-1.5 bg-[#379C94] rounded-full animate-bounce" />
                      </div>
                    </motion.div>
                  )}
                  <div ref={scrollRef} />
                </div>
              </ScrollArea>

              {/* Input */}
              <div className="px-5 py-4 border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSend();
                  }}
                  className="flex gap-2"
                >
                  <Input
                    placeholder="Ask about courses, graduation requirements, GPA..."
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    className="flex-1 h-10 text-sm bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 rounded-xl focus-visible:ring-[#379C94]/20 focus-visible:border-[#379C94] placeholder:text-slate-400"
                  />
                  <Button
                    type="submit"
                    size="icon"
                    disabled={!input.trim() || isTyping}
                    className="h-10 w-10 bg-[#379C94] hover:bg-[#2d8079] text-white rounded-xl shadow-sm shadow-[#379C94]/20 transition-all disabled:opacity-40"
                  >
                    <Send size={16} />
                  </Button>
                </form>
              </div>
            </div>
          </motion.div>

          {/* Sidebar */}
          <motion.div
            className="lg:col-span-1"
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.3 }}
          >
            <Tabs defaultValue="predictions" className="w-full">
              <TabsList className="grid w-full grid-cols-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700/70 p-1 rounded-xl shadow-sm h-auto gap-1">
                <TabsTrigger
                  value="predictions"
                  className="rounded-lg py-2 text-sm font-semibold text-slate-500 dark:text-slate-400 gap-1.5 transition-all
                    data-[state=active]:bg-[#379C94] data-[state=active]:text-white data-[state=active]:shadow-md data-[state=active]:shadow-[#379C94]/25"
                >
                  <Brain className="h-4 w-4" />
                  <span className="hidden sm:inline">Predictions</span>
                </TabsTrigger>
                <TabsTrigger
                  value="insights"
                  className="rounded-lg py-2 text-sm font-semibold text-slate-500 dark:text-slate-400 gap-1.5 transition-all
                    data-[state=active]:bg-[#379C94] data-[state=active]:text-white data-[state=active]:shadow-md data-[state=active]:shadow-[#379C94]/25"
                >
                  <Lightbulb className="h-4 w-4" />
                  <span className="hidden sm:inline">Insights</span>
                </TabsTrigger>
              </TabsList>

              <TabsContent value="predictions" className="space-y-4 mt-4">
                <AIAdvisorDashboard
                  studentId={user?.matricNumber || "default"}
                  compact={false}
                />
              </TabsContent>

              <TabsContent value="insights" className="space-y-3 mt-4">
                {insights.map((insight, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.08 }}
                  >
                    <Card className="border border-slate-200/80 dark:border-slate-700/60 bg-white dark:bg-slate-900 shadow-sm hover:shadow-md transition-shadow">
                      <CardContent className="px-4 py-4">
                        <div className="flex gap-3 items-start">
                          <div
                            className={`p-2 rounded-lg ${insight.iconBg} flex-shrink-0`}
                          >
                            <insight.icon
                              className={`h-4 w-4 ${insight.iconColor}`}
                            />
                          </div>
                          <div>
                            <h4 className="font-semibold text-sm text-slate-700 dark:text-slate-200">
                              {insight.title}
                            </h4>
                            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 leading-relaxed">
                              {insight.description}
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </TabsContent>
            </Tabs>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
}

// Simple rule-based logic to simulate AI
function generateResponse(query: string, user: any, curriculum: any): string {
  const q = query.toLowerCase();

  if (q.includes("programme") || q.includes("major")) {
    return `You are currently enrolled in the ${user.programmeName} (${user.programme}) programme.`;
  }

  if (
    q.includes("credit") ||
    q.includes("graduate") ||
    q.includes("requirement")
  ) {
    const reqs = curriculum.programmes.find(
      (p: any) => p.code === user.programme,
    )?.graduationRequirements[user.modeOfEntry];
    if (reqs) {
      return `For ${user.modeOfEntry} entry, you need a total of ${reqs.totalCredits} credits to graduate. This includes ${reqs.coreCredits} core credits and ${reqs.electiveCredits} elective credits.`;
    }
  }

  if (
    q.includes("list") ||
    q.includes("show") ||
    (q.includes("what") && q.includes("courses"))
  ) {
    const levelMatch = q.match(/(100|200|300|400)/);
    const level = levelMatch ? levelMatch[0] : user.level;
    const progData = curriculum.programmes.find(
      (p: any) => p.code === user.programme,
    );
    const courses = progData?.levels[level];
    if (courses) {
      const harmattan = courses.Harmattan?.map(
        (c: any) => `${c.code}: ${c.title}`,
      ).join("\n• ");
      const rain = courses.Rain?.map((c: any) => `${c.code}: ${c.title}`).join(
        "\n• ",
      );
      return `Here are the courses for ${level} Level:\n\nHarmattan Semester:\n• ${harmattan || "None"}\n\nRain Semester:\n• ${rain || "None"}`;
    }
  }

  if (q.includes("course") || q.includes("subject")) {
    const levelMatch = q.match(/(100|200|300|400)/);
    const level = levelMatch ? levelMatch[0] : user.level;
    const progData = curriculum.programmes.find(
      (p: any) => p.code === user.programme,
    );
    const courses = progData?.levels[level];
    if (courses) {
      const harmattanCount = courses.Harmattan?.length || 0;
      const rainCount = courses.Rain?.length || 0;
      return `For ${level} level, you have ${harmattanCount} courses in Harmattan semester and ${rainCount} courses in Rain semester. You can ask me to "list them" to see the full list.`;
    }
  }

  if (
    q.includes("learn") ||
    q.includes("study") ||
    q.includes("html") ||
    q.includes("css") ||
    q.includes("java") ||
    q.includes("python")
  ) {
    if (q.includes("html") || q.includes("css")) {
      return "For learning HTML and CSS, I recommend checking the 'Resource Hub' for the 'Introduction to Web Technologies' materials. Additionally, external sites like MDN Web Docs, W3Schools, and freeCodeCamp are excellent free resources.";
    }
    if (q.includes("java") || q.includes("python")) {
      return "For programming languages like Java or Python, check your 'Resource Hub' under the 'Programming' category. You can also practice on platforms like LeetCode, HackerRank, or Codecademy.";
    }
    return "You can find study materials in the 'Resource Hub' section of this dashboard. It contains PDFs, video links, and lecture notes relevant to your current level.";
  }

  if (q.includes("gpa") || q.includes("cgpa") || q.includes("calculate")) {
    return "Your CGPA is calculated based on the grade points of all your registered courses. You can use the 'Result Entry' page to simulate your grades and see how it affects your CGPA.";
  }

  if (q.includes("advisor") || q.includes("contact")) {
    return `Your academic advisor for ${user.level} Level ${user.programme} is Dr. A. Bello. You can reach them at a.bello@alhikmah.edu.ng during office hours (Mon-Wed, 10am-2pm).`;
  }

  return "That's a good question. While I'm still learning, I recommend checking your student handbook or contacting your course advisor for specific details regarding that. Is there anything else about your courses or credits I can help with?";
}
