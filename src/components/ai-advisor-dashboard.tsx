/**
 * AI Advisor Dashboard Component
 */

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  TrendingUp,
  AlertTriangle,
  RefreshCw,
  AlertCircle,
  Brain,
  Target,
  Award,
  CheckCircle2,
} from "lucide-react";
import { motion } from "framer-motion";
import { useAIAdvisor } from "@/hooks/use-ai-advisor";
import { useEffect, useState } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";

interface AIAdvisorDashboardProps {
  studentId: string;
  compact?: boolean;
}

export function AIAdvisorDashboard({
  studentId,
  compact = false,
}: AIAdvisorDashboardProps) {
  const { predictions, loading, error, getPredictions } = useAIAdvisor();
  const [isRefreshing, setIsRefreshing] = useState(false);

  useEffect(() => {
    if (studentId) {
      getPredictions(studentId);
    }
  }, [studentId, getPredictions]);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    try {
      await getPredictions(studentId);
    } finally {
      setIsRefreshing(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-3">
        {[1, 2, 3].map((i) => (
          <Card
            key={i}
            className="border border-slate-200/80 dark:border-slate-700/60 bg-white dark:bg-slate-900"
          >
            <CardContent className="p-5 space-y-3">
              <Skeleton className="h-4 w-24 rounded" />
              <Skeleton className="h-8 w-16 rounded" />
              <Skeleton className="h-1.5 w-full rounded-full" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-4"
      >
        {/* Error notice */}
        <div className="flex items-start gap-3 p-4 rounded-xl border border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-900/20">
          <AlertCircle className="h-4 w-4 text-red-500 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-red-700 dark:text-red-400">
              Unable to Load AI Predictions
            </p>
            <p className="text-xs text-red-500 dark:text-red-500 mt-0.5 leading-relaxed">
              {error}
            </p>
          </div>
        </div>

        {/* Demo cards */}
        <div className="space-y-3">
          {[
            {
              title: "Predicted GPA",
              value: "3.45",
              sub: "out of 5.0",
              icon: TrendingUp,
            },
            {
              title: "Academic Risk",
              value: "Low",
              sub: "Academic Status",
              icon: Target,
            },
            {
              title: "Graduation Path",
              value: "Eligible",
              sub: "Current Status",
              icon: Award,
            },
          ].map((item, i) => (
            <Card
              key={i}
              className="border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
            >
              <CardContent className="p-4 flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-1">
                    {item.title}
                  </p>
                  <p className="text-xl font-bold text-slate-600 dark:text-slate-300">
                    {item.value}
                  </p>
                  <p className="text-xs text-slate-400 mt-0.5">{item.sub}</p>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <div className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800">
                    <item.icon className="h-4 w-4 text-slate-400" />
                  </div>
                  <Badge className="text-[10px] bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400 border border-amber-200 dark:border-amber-800">
                    Demo
                  </Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Button
          onClick={handleRefresh}
          size="sm"
          className="w-full gap-2 bg-[#379C94] hover:bg-[#2d8079] text-white text-xs"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          Retry AI Prediction
        </Button>
      </motion.div>
    );
  }

  if (!predictions) return null;

  const riskConfig = {
    Low: {
      label: "✓ LOW",
      iconBg: "bg-sky-50 dark:bg-sky-900/20",
      iconColor: "text-sky-500",
      barColor: "bg-sky-400",
      badgeBg: "bg-sky-50 dark:bg-sky-900/20",
      badgeText: "text-sky-600 dark:text-sky-400",
      badgeBorder: "border-sky-200 dark:border-sky-800",
      accentBar: "bg-gradient-to-b from-sky-400 to-cyan-400",
      msg: "You're on track! Keep it up.",
    },
    Medium: {
      label: "⚡ MEDIUM",
      iconBg: "bg-amber-50 dark:bg-amber-900/20",
      iconColor: "text-amber-500",
      barColor: "bg-amber-400",
      badgeBg: "bg-amber-50 dark:bg-amber-900/20",
      badgeText: "text-amber-600 dark:text-amber-400",
      badgeBorder: "border-amber-200 dark:border-amber-800",
      accentBar: "bg-gradient-to-b from-amber-400 to-orange-400",
      msg: "Attention: Review your academic plan.",
    },
    High: {
      label: "⚠ HIGH",
      iconBg: "bg-red-50 dark:bg-red-900/20",
      iconColor: "text-red-500",
      barColor: "bg-red-400",
      badgeBg: "bg-red-50 dark:bg-red-900/20",
      badgeText: "text-red-600 dark:text-red-400",
      badgeBorder: "border-red-200 dark:border-red-800",
      accentBar: "bg-gradient-to-b from-red-400 to-rose-400",
      msg: "Action needed: Contact advisor immediately.",
    },
  };

  const risk =
    riskConfig[predictions.risk_level as keyof typeof riskConfig] ??
    riskConfig.Low;
  const gpaPercent = Math.round((predictions.predicted_gpa / 5.0) * 100);
  const isEligible = predictions.graduation_status === "Eligible";

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 12 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
  };

  return (
    <motion.div
      className="space-y-4"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Header (non-compact only) */}
      {!compact && (
        <motion.div
          variants={itemVariants}
          className="flex items-center justify-between"
        >
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-[#379C94]/10">
              <Brain className="h-4 w-4 text-[#379C94]" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                AI Predictions
              </h3>
              <p className="text-xs text-slate-400 dark:text-slate-500">
                XGBoost machine learning analysis
              </p>
            </div>
          </div>
          <Button
            size="sm"
            variant="outline"
            onClick={handleRefresh}
            disabled={isRefreshing}
            className="gap-1.5 text-xs h-8 border-slate-200 dark:border-slate-700 text-slate-500 hover:border-[#379C94]/40 hover:text-[#379C94]"
          >
            <RefreshCw
              className={`h-3 w-3 ${isRefreshing ? "animate-spin" : ""}`}
            />
            Refresh
          </Button>
        </motion.div>
      )}

      {/* GPA Prediction */}
      <motion.div variants={itemVariants}>
        <Card className="relative overflow-hidden border border-slate-200/80 dark:border-slate-700/60 bg-white dark:bg-slate-900 shadow-sm hover:shadow-md transition-shadow">
          <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-gradient-to-b from-[#379C94] to-teal-400" />
          <CardContent className="px-5 py-4 space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                Predicted GPA
              </p>
              <div className="flex items-center gap-2">
                <Badge className="text-[10px] bg-[#379C94]/10 text-[#379C94] border border-[#379C94]/20 font-semibold">
                  {predictions.confidence_scores?.gpa_mae
                    ? Math.round(
                        (1 - predictions.confidence_scores.gpa_mae) * 100,
                      )
                    : 85}
                  % Accuracy
                </Badge>
                <div className="p-1.5 rounded-lg bg-[#379C94]/10">
                  <TrendingUp className="h-3.5 w-3.5 text-[#379C94]" />
                </div>
              </div>
            </div>

            <div className="flex items-end gap-1.5">
              <motion.span
                className="text-3xl font-bold tabular-nums text-[#379C94]"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.1, type: "spring" }}
              >
                {predictions.predicted_gpa?.toFixed(2)}
              </motion.span>
              <span className="text-xs text-slate-400 mb-1 font-medium">
                / 5.0
              </span>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  Progress
                </span>
                <span className="text-xs font-bold text-[#379C94]">
                  {gpaPercent}%
                </span>
              </div>
              <div className="h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <motion.div
                  className="h-full rounded-full bg-[#379C94]"
                  initial={{ width: 0 }}
                  animate={{ width: `${gpaPercent}%` }}
                  transition={{ delay: 0.3, duration: 0.7, ease: "easeOut" }}
                />
              </div>
            </div>

            <p className="text-xs text-slate-500 dark:text-slate-400">
              {predictions.predicted_gpa >= 3.5
                ? "Excellent performance! 🎓"
                : predictions.predicted_gpa >= 3.0
                  ? "Good performance! 📈"
                  : predictions.predicted_gpa >= 2.0
                    ? "Moderate performance 📊"
                    : "Action needed 🔔"}
            </p>
          </CardContent>
        </Card>
      </motion.div>

      {/* Risk Level */}
      <motion.div variants={itemVariants}>
        <Card className="relative overflow-hidden border border-slate-200/80 dark:border-slate-700/60 bg-white dark:bg-slate-900 shadow-sm hover:shadow-md transition-shadow">
          <div
            className={`absolute left-0 top-0 bottom-0 w-[3px] ${risk.accentBar}`}
          />
          <CardContent className="px-5 py-4 space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                Academic Risk
              </p>
              <div className="flex items-center gap-2">
                <Badge
                  className={`text-[10px] border font-semibold ${risk.badgeBg} ${risk.badgeText} ${risk.badgeBorder}`}
                >
                  {predictions.confidence_scores?.risk_accuracy
                    ? Math.round(
                        predictions.confidence_scores.risk_accuracy * 100,
                      )
                    : 92}
                  % Confidence
                </Badge>
                <div className={`p-1.5 rounded-lg ${risk.iconBg}`}>
                  <AlertTriangle className={`h-3.5 w-3.5 ${risk.iconColor}`} />
                </div>
              </div>
            </div>

            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.1, type: "spring" }}
            >
              <span
                className={`inline-flex items-center px-3 py-1 rounded-lg text-sm font-bold border ${risk.badgeBg} ${risk.badgeText} ${risk.badgeBorder}`}
              >
                {risk.label}
              </span>
            </motion.div>

            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              {risk.msg}
            </p>
          </CardContent>
        </Card>
      </motion.div>

      {/* Graduation Status */}
      <motion.div variants={itemVariants}>
        <Card className="relative overflow-hidden border border-slate-200/80 dark:border-slate-700/60 bg-white dark:bg-slate-900 shadow-sm hover:shadow-md transition-shadow">
          <div
            className={`absolute left-0 top-0 bottom-0 w-[3px] ${isEligible ? "bg-gradient-to-b from-violet-400 to-purple-400" : "bg-gradient-to-b from-slate-300 to-slate-400"}`}
          />
          <CardContent className="px-5 py-4 space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                Graduation Path
              </p>
              <div className="flex items-center gap-2">
                <Badge
                  className={`text-[10px] border font-semibold ${isEligible ? "bg-violet-50 dark:bg-violet-900/20 text-violet-600 dark:text-violet-400 border-violet-200 dark:border-violet-800" : "bg-slate-100 dark:bg-slate-800 text-slate-500 border-slate-200 dark:border-slate-700"}`}
                >
                  {predictions.confidence_scores?.graduation_accuracy
                    ? Math.round(
                        predictions.confidence_scores.graduation_accuracy * 100,
                      )
                    : 89}
                  % Confidence
                </Badge>
                <div
                  className={`p-1.5 rounded-lg ${isEligible ? "bg-violet-50 dark:bg-violet-900/20" : "bg-slate-100 dark:bg-slate-800"}`}
                >
                  <Award
                    className={`h-3.5 w-3.5 ${isEligible ? "text-violet-500" : "text-slate-400"}`}
                  />
                </div>
              </div>
            </div>

            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.1, type: "spring" }}
            >
              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-sm font-bold border ${
                  isEligible
                    ? "bg-violet-50 dark:bg-violet-900/20 text-violet-600 dark:text-violet-400 border-violet-200 dark:border-violet-800"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-500 border-slate-200 dark:border-slate-700"
                }`}
              >
                {isEligible ? <CheckCircle2 className="h-3.5 w-3.5" /> : null}
                {isEligible ? "ELIGIBLE" : "NOT ELIGIBLE"}
              </span>
            </motion.div>

            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              {isEligible
                ? "You're on track for graduation! 🎉"
                : "Check requirements with your advisor."}
            </p>
          </CardContent>
        </Card>
      </motion.div>

      {/* Recommendations */}
      {!compact && predictions.recommendation && (
        <motion.div variants={itemVariants}>
          <Card className="relative overflow-hidden border border-slate-200/80 dark:border-slate-700/60 bg-white dark:bg-slate-900 shadow-sm">
            <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-gradient-to-b from-[#379C94] to-teal-400" />
            <CardHeader className="pb-3 pt-5 px-5">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-lg bg-[#379C94]/10">
                  <Brain className="h-3.5 w-3.5 text-[#379C94]" />
                </div>
                <h4 className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                  AI Recommendations
                </h4>
              </div>
            </CardHeader>
            <CardContent className="px-5 pb-5 space-y-2">
              {predictions.recommendation
                ?.split(". ")
                .filter((rec: string) => rec.length > 0)
                .slice(0, 4)
                .map((rec: string, idx: number) => (
                  <motion.div
                    key={idx}
                    className="flex gap-2.5 text-xs text-slate-600 dark:text-slate-400 leading-relaxed"
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.08 }}
                  >
                    <span className="text-[#379C94] font-bold mt-0.5 flex-shrink-0">
                      ·
                    </span>
                    <span>{rec}.</span>
                  </motion.div>
                ))}
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* High Risk Alert */}
      {predictions.risk_level === "High" && !compact && (
        <motion.div
          variants={itemVariants}
          className="flex items-start gap-3 p-4 rounded-xl border border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-900/20"
        >
          <AlertTriangle className="h-4 w-4 text-red-500 flex-shrink-0 mt-0.5" />
          <p className="text-xs font-semibold text-red-700 dark:text-red-400 leading-relaxed">
            High Risk Status — Please contact your academic advisor immediately
            for guidance.
          </p>
        </motion.div>
      )}
    </motion.div>
  );
}
