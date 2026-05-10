import { Link, useLocation } from "wouter";
import { useApp } from "@/lib/store";
import logo from "./logo.svg";
import {
  LayoutDashboard,
  BookOpen,
  GraduationCap,
  Library,
  CheckCircle,
  LogOut,
  Menu,
  X,
  Calculator,
  Brain,
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { motion } from "framer-motion";
import { FaUser } from "react-icons/fa";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const { user, logout } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  const getPageName = () => {
    const pageMap: Record<string, string> = {
      "/": "Dashboard",
      "/courses": "Course Catalog",
      "/results": "Result Entry",
      "/advisor": "AI Advisor",
      "/calculator": "GPA Calculator",
      "/resources": "Resource Hub",
      "/eligibility": "Graduation Check",
    };
    return pageMap[location] || "Dashboard";
  };

  const navItems = [
    { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/courses", label: "Courses", icon: BookOpen },
    { href: "/results", label: "Results", icon: GraduationCap },
    { href: "/calculator", label: "GPA Calculator", icon: Calculator },
    { href: "/advisor", label: "AI Advisor", icon: Brain },
    { href: "/resources", label: "Resources", icon: Library },
    { href: "/eligibility", label: "Graduation", icon: CheckCircle },
  ];

  const NavContent = ({ isMobile = false }) => (
    <div
      className={cn(
        "flex flex-col h-full",
        "bg-[#1A2329] text-white",
        !isMobile && "border-r border-white/5",
      )}
    >
      {/* Logo */}
      <div className="px-2 py-1 border-b border-white/5 ">
        <div className="rounded-sm overflow-hidden min-h-[74px] flex justify-center items-center bg-[#f8f8f5] px-1 py-1 shadow-sm">
          <img src={logo} alt="Logo" className="h-auto w-full" />
        </div>
      </div>

      {/* Nav Items */}
      <div className="flex-1 flex flex-col py-5 px-3 gap-1 overflow-y-auto">
        {/* Section label */}
        <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-500 px-3 mb-2">
          Navigation
        </p>

        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location === item.href;

          return (
            <div className="flex flex-col gap-7">
              {" "}
              <Link key={item.href} href={item.href}>
                <motion.div
                  className={cn(
                    "flex items-center gap-3 px-3 py-2.5 mb-2 rounded-md  text-sm font-medium transition-colors duration-150 cursor-pointer",
                    isActive
                      ? "bg-[#379C94] text-white shadow-md shadow-[#379C94]/30"
                      : "text-slate-400 hover:bg-white/5 hover:text-slate-100",
                  )}
                  onClick={() => {
                    window.scrollTo({ top: 0, behavior: "smooth" });
                    if (isMobile) setMobileOpen(false);
                  }}
                  whileHover={{ x: isActive ? 0 : 3 }}
                  transition={{ duration: 0.15 }}
                >
                  <div
                    className={cn(
                      "flex-shrink-0 p-1.5 rounded-lg",
                      isActive
                        ? "bg-white/20"
                        : "bg-white/5 group-hover:bg-white/10",
                    )}
                  >
                    <Icon size={15} />
                  </div>
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.div
                      className="ml-auto h-1.5 w-1.5 rounded-full bg-white/80"
                      layoutId="activeIndicator"
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 30,
                      }}
                    />
                  )}
                </motion.div>
              </Link>
            </div>
          );
        })}
      </div>

      {/* User Section */}
      <div className="p-3 border-t border-white/5 space-y-2">
        {user && (
          <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-white/5 border border-white/5">
            <Avatar className="h-8 w-8 flex-shrink-0 bg-[#379C94] text-white text-xs font-bold ring-2 ring-[#379C94]/30">
              <AvatarFallback className="text-xs bg-[#379C94] text-white">
                {user.name ? (
                  user.name.slice(0, 2).toUpperCase()
                ) : (
                  <FaUser className="text-sm" />
                )}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-slate-100 truncate leading-tight">
                {user.name || "User"}
              </p>
              <p className="text-xs text-slate-500 truncate font-mono mt-0.5">
                {user.matricNumber}
              </p>
            </div>
          </div>
        )}

        <Button
          variant="ghost"
          className="w-full justify-start gap-2.5 text-sm font-medium text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-colors rounded-xl px-3 py-2.5 h-auto"
          onClick={logout}
        >
          <LogOut size={15} />
          Sign Out
        </Button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex md:flex-col w-60 fixed h-full z-30 shadow-xl">
        <NavContent />
      </aside>

      {/* Main Content Wrapper */}
      <div className="flex flex-col flex-1 md:ml-60">
        {/* Top Header */}
        <header className="sticky top-0 z-20 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="px-6 py-3">
            <div className="flex items-center justify-between gap-4">
              {/* Left */}
              <div className="flex items-center gap-3">
                {/* Mobile Menu */}
                <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
                  <SheetTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="md:hidden text-slate-600 dark:text-slate-400 h-8 w-8"
                    >
                      {mobileOpen ? <X size={18} /> : <Menu size={18} />}
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="left" className="p-0 w-60 border-0">
                    <NavContent isMobile={true} />
                  </SheetContent>
                </Sheet>

                <div className="flex flex-col gap-0.5">
                  <h1 className="text-base font-bold text-slate-800 dark:text-slate-100 leading-tight">
                    {getPageName()}
                  </h1>
                  <p className="text-xs text-slate-400 dark:text-slate-500 font-medium">
                    Welcome back,{" "}
                    <span className="text-[#379C94] font-semibold">
                      {user?.name?.split(" ")[0] || "Student"}
                    </span>{" "}
                    — ready to take on the semester?
                  </p>
                </div>
              </div>

              {/* Right — University Logo */}
              <div className="flex-shrink-0">
                <img
                  src="/al-hikmah-logo.svg"
                  alt="Al-Hikmah University"
                  className="h-14 w-auto max-w-[180px] object-contain opacity-90"
                />
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 overflow-auto p-6 bg-slate-50 dark:bg-slate-950">
          <div className="max-w-7xl mx-auto">{children}</div>
        </main>
      </div>
    </div>
  );
}
