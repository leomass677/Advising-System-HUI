import { Link } from "wouter";
import { motion } from "framer-motion";
import {
  GraduationCap,
  Brain,
  BookOpen,
  Calculator,
  CheckCircle2,
  Library,
  ArrowRight,
  Sparkles,
  TrendingUp,
  Shield,
} from "lucide-react";
import logo from "../components/logo.svg";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay, ease: "easeOut" },
  }),
};

const features = [
  {
    icon: Brain,
    title: "AI Academic Advisor",
    desc: "XGBoost-powered predictions for your GPA, academic risk, and graduation path — updated in real time.",
    color: "text-violet-500",
    bg: "bg-violet-50 dark:bg-violet-900/20",
    bar: "from-violet-400 to-purple-400",
  },
  {
    icon: Calculator,
    title: "GPA Calculator",
    desc: "Simulate any grade combination and instantly see how it affects your CGPA across all levels.",
    color: "text-[#379C94]",
    bg: "bg-[#379C94]/10",
    bar: "from-[#379C94] to-teal-400",
  },
  {
    icon: BookOpen,
    title: "Course Catalog",
    desc: "Browse every course across all levels and semesters for your programme — Harmattan and Rain.",
    color: "text-amber-500",
    bg: "bg-amber-50 dark:bg-amber-900/20",
    bar: "from-amber-400 to-orange-400",
  },
  {
    icon: CheckCircle2,
    title: "Graduation Eligibility",
    desc: "Instantly know if you've met your credit requirements and what's left before you can graduate.",
    color: "text-emerald-500",
    bg: "bg-emerald-50 dark:bg-emerald-900/20",
    bar: "from-emerald-400 to-teal-400",
  },
  {
    icon: TrendingUp,
    title: "Result Tracking",
    desc: "Enter your semester grades, track cumulative performance, and spot trends before exams.",
    color: "text-sky-500",
    bg: "bg-sky-50 dark:bg-sky-900/20",
    bar: "from-sky-400 to-cyan-400",
  },
  {
    icon: Library,
    title: "Resource Hub",
    desc: "Curated PDFs, video courses, and external links — filtered to your exact programme and level.",
    color: "text-rose-500",
    bg: "bg-rose-50 dark:bg-rose-900/20",
    bar: "from-rose-400 to-pink-400",
  },
];

const stats = [
  { value: "3", label: "Programmes", sub: "SEN · CYB · CMP" },
  { value: "4", label: "Academic Levels", sub: "100 – 400" },
  { value: "AI", label: "Powered Advisor", sub: "XGBoost ML" },
  { value: "∞", label: "GPA Simulations", sub: "No limits" },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 font-sans">
      {/* ── NAV ────────────────────────────────────────── */}
      <header className="sticky top-0 z-50 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <img src={logo} alt="logo" className="w-54 h-auto" />
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <Link href="/auth">
              <button className="text-sm font-semibold text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-100 transition-colors px-3 py-1.5">
                Sign In
              </button>
            </Link>
            <Link href="/auth">
              <button className="inline-flex items-center gap-1.5 text-sm font-semibold bg-[#379C94] hover:bg-[#2d8079] text-white px-4 py-2 rounded-xl shadow-sm shadow-[#379C94]/20 transition-all">
                Get Started <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </Link>
          </div>
        </div>
      </header>

      {/* ── HERO ───────────────────────────────────────── */}
      <section className="relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-[#379C94]/6 rounded-full blur-3xl" />
          <div className="absolute top-24 right-0 w-72 h-72 bg-violet-400/5 rounded-full blur-3xl" />
          <div className="absolute -top-8 left-0 w-64 h-64 bg-amber-400/5 rounded-full blur-3xl" />
          {/* Subtle grid */}
          <div
            className="absolute inset-0 opacity-[0.025]"
            style={{
              backgroundImage:
                "linear-gradient(#379C94 1px, transparent 1px), linear-gradient(90deg, #379C94 1px, transparent 1px)",
              backgroundSize: "60px 60px",
            }}
          />
        </div>

        <div className="relative max-w-6xl mx-auto px-6 pt-24 pb-20 text-center">
          {/* Badge */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#379C94]/10 border border-[#379C94]/20 mb-8"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#379C94]" />
            <span className="text-xs font-semibold text-[#379C94] uppercase tracking-widest">
              AI-Powered Academic System
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.1}
            className="text-5xl md:text-6xl font-black text-slate-800 dark:text-slate-100 tracking-tight leading-[1.1] mb-6"
          >
            Your Academic Journey,{" "}
            <span className="relative">
              <span className="text-[#379C94]">Simplified.</span>
              <svg
                className="absolute -bottom-2 left-0 w-full"
                height="6"
                viewBox="0 0 200 6"
                preserveAspectRatio="none"
              >
                <path
                  d="M0 3 Q50 0 100 3 Q150 6 200 3"
                  stroke="#379C94"
                  strokeWidth="2.5"
                  fill="none"
                  strokeLinecap="round"
                  opacity="0.4"
                />
              </svg>
            </span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.2}
            className="text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed mb-10"
          >
            Track your GPA, plan your courses, check graduation eligibility, and
            get AI-powered academic guidance — all in one place built for
            Al-Hikmah University students.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.3}
            className="flex items-center justify-center gap-3 flex-wrap"
          >
            <Link href="/auth">
              <button className="inline-flex items-center gap-2 bg-[#379C94] hover:bg-[#2d8079] text-white font-semibold px-7 py-3.5 rounded-xl shadow-md shadow-[#379C94]/25 transition-all hover:scale-[1.02] active:scale-[0.98]">
                <GraduationCap className="h-4 w-4" />
                Start for Free
              </button>
            </Link>
            <Link href="/auth">
              <button className="inline-flex items-center gap-2 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 font-semibold px-7 py-3.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-all">
                Sign In to Dashboard
                <ArrowRight className="h-4 w-4" />
              </button>
            </Link>
          </motion.div>

          {/* Portal badge */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.4}
            className="mt-8 inline-flex items-center gap-2 text-xs text-slate-400 dark:text-slate-600"
          >
            <Shield className="h-3.5 w-3.5" />
            Exclusively for Al-Hikmah University students
          </motion.div>
        </div>
      </section>

      {/* ── STATS ──────────────────────────────────────── */}
      <section className="border-y border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
        <div className="max-w-6xl mx-auto px-6 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i * 0.08}
                className="text-center"
              >
                <p className="text-4xl font-black text-[#379C94] tabular-nums mb-1">
                  {s.value}
                </p>
                <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                  {s.label}
                </p>
                <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">
                  {s.sub}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURES ───────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-6 py-24">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-xs font-semibold uppercase tracking-widest text-[#379C94] mb-3">
            Everything You Need
          </p>
          <h2 className="text-3xl md:text-4xl font-black text-slate-800 dark:text-slate-100 tracking-tight">
            Built for student success
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mt-3 max-w-xl mx-auto">
            Every tool designed around how Al-Hikmah students actually plan,
            track, and navigate their academic life.
          </p>
        </motion.div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={i * 0.07}
            >
              <div className="relative overflow-hidden rounded-2xl border border-slate-200/80 dark:border-slate-700/60 bg-white dark:bg-slate-900 shadow-sm hover:shadow-md transition-shadow group h-full">
                {/* Left accent bar */}
                <div
                  className={`absolute left-0 top-0 bottom-0 w-[3px] bg-gradient-to-b ${f.bar}`}
                />
                <div className="px-6 py-6">
                  <div className={`inline-flex p-2.5 rounded-xl ${f.bg} mb-4`}>
                    <f.icon className={`h-5 w-5 ${f.color}`} />
                  </div>
                  <h3 className="font-semibold text-slate-700 dark:text-slate-200 mb-2">
                    {f.title}
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                    {f.desc}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── AI HIGHLIGHT ───────────────────────────────── */}
      <section className="bg-white dark:bg-slate-900 border-y border-slate-200 dark:border-slate-800">
        <div className="max-w-6xl mx-auto px-6 py-24">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <p className="text-xs font-semibold uppercase tracking-widest text-violet-500 mb-3">
                AI Advisor
              </p>
              <h2 className="text-3xl md:text-4xl font-black text-slate-800 dark:text-slate-100 tracking-tight mb-5 leading-tight">
                Your personal AI doesn't just track —{" "}
                <span className="text-violet-500">it predicts.</span>
              </h2>
              <p className="text-slate-500 dark:text-slate-400 leading-relaxed mb-8">
                Powered by XGBoost machine learning, the AI Advisor analyses
                your grades and credit history to forecast your next GPA,
                classify your academic risk level, and determine your graduation
                eligibility — before results are even out.
              </p>
              <ul className="space-y-3">
                {[
                  "GPA prediction with confidence scoring",
                  "Low / Medium / High risk classification",
                  "Graduation path eligibility check",
                  "Personalised step-by-step recommendations",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400"
                  >
                    <CheckCircle2 className="h-4 w-4 text-violet-500 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Mock prediction cards */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={0.15}
              className="space-y-3"
            >
              {[
                {
                  label: "Predicted GPA",
                  value: "4.21",
                  color: "text-[#379C94]",
                  bar: "bg-[#379C94]",
                  pct: 84,
                  badge: "85% Accuracy",
                  badgeBg: "bg-[#379C94]/10 text-[#379C94] border-[#379C94]/20",
                },
                {
                  label: "Academic Risk",
                  value: "LOW",
                  color: "text-sky-500",
                  bar: "bg-sky-400",
                  pct: 100,
                  badge: "92% Confidence",
                  badgeBg:
                    "bg-sky-50 text-sky-600 border-sky-200 dark:bg-sky-900/20 dark:text-sky-400 dark:border-sky-800",
                },
                {
                  label: "Graduation Path",
                  value: "ELIGIBLE",
                  color: "text-violet-500",
                  bar: "bg-violet-400",
                  pct: 100,
                  badge: "89% Confidence",
                  badgeBg:
                    "bg-violet-50 text-violet-600 border-violet-200 dark:bg-violet-900/20 dark:text-violet-400 dark:border-violet-800",
                },
              ].map((card) => (
                <div
                  key={card.label}
                  className="relative rounded-2xl border border-slate-200/80 dark:border-slate-700/60 bg-white dark:bg-slate-900 px-5 py-4 shadow-sm overflow-hidden"
                >
                  <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-gradient-to-b from-violet-400 to-purple-400" />
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                      {card.label}
                    </p>
                    <span
                      className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${card.badgeBg}`}
                    >
                      {card.badge}
                    </span>
                  </div>
                  <p
                    className={`text-2xl font-black tabular-nums ${card.color} mb-2`}
                  >
                    {card.value}
                  </p>
                  <div className="h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${card.bar}`}
                      style={{ width: `${card.pct}%` }}
                    />
                  </div>
                </div>
              ))}

              {/* Watermark */}
              <p className="text-center text-xs text-slate-300 dark:text-slate-700 pt-1">
                Sample predictions — your data will vary
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── CTA ────────────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-6 py-24">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl bg-[#1A2329] px-8 py-16 text-center"
        >
          {/* Decoration */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#379C94] via-teal-400 to-cyan-300" />
            <div className="absolute -top-16 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#379C94]/10 rounded-full blur-3xl" />
          </div>

          <div className="relative">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-[#379C94] text-white shadow-lg shadow-[#379C94]/30 mb-6">
              <GraduationCap className="h-8 w-8" />
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight mb-4">
              Ready to take control of your degree?
            </h2>
            <p className="text-slate-400 max-w-lg mx-auto mb-10 leading-relaxed">
              Join Al-Hikmah students already using the portal to plan smarter,
              track progress, and graduate confidently.
            </p>
            <Link href="/auth">
              <button className="inline-flex items-center gap-2 bg-[#379C94] hover:bg-[#2d8079] text-white font-semibold px-8 py-4 rounded-xl shadow-lg shadow-[#379C94]/30 transition-all hover:scale-[1.02] active:scale-[0.98] text-base">
                <GraduationCap className="h-5 w-5" />
                Create Your Account
              </button>
            </Link>
          </div>
        </motion.div>
      </section>

      {/* ── FOOTER ─────────────────────────────────────── */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
        <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-lg bg-[#379C94] flex items-center justify-center">
              <GraduationCap className="h-3.5 w-3.5 text-white" />
            </div>
            <span className="text-sm font-semibold text-slate-600 dark:text-slate-400">
              Al-Hikmah University Academic Portal
            </span>
          </div>
          <p className="text-xs text-slate-400 dark:text-slate-600">
            Built for students of Al-Hikmah University, Ilorin.
          </p>
        </div>
      </footer>
    </div>
  );
}
