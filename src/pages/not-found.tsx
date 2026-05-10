import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-slate-50 dark:bg-slate-950 p-4">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="w-full max-w-sm text-center"
      >
        {/* Teal icon */}
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-[#379C94] text-white shadow-lg shadow-[#379C94]/25 mb-6">
          <span className="text-3xl font-black leading-none">4</span>
          <span className="text-3xl font-black leading-none text-white/70">
            0
          </span>
          <span className="text-3xl font-black leading-none">4</span>
        </div>

        <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100 tracking-tight">
          Page Not Found
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
          The page you're looking for doesn't exist or may have been moved.
        </p>

        <div className="mt-8">
          <Link href="/">
            <Button className="gap-2 bg-[#379C94] hover:bg-[#2d8079] text-white shadow-sm shadow-[#379C94]/20 transition-all">
              <ArrowLeft className="h-4 w-4" />
              Back to Dashboard
            </Button>
          </Link>
        </div>

        <p className="text-xs text-slate-300 dark:text-slate-700 mt-8">
          Al-Hikmah University · Academic Portal
        </p>
      </motion.div>
    </div>
  );
}
