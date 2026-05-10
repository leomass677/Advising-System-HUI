import { useState } from "react";
import { useApp } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import logo from "../components/logo.svg";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useLocation } from "wouter";
import {
  GraduationCap,
  AlertCircle,
  Eye,
  EyeOff,
  Mail,
  CheckCircle2,
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion, AnimatePresence } from "framer-motion";

export default function AuthPage() {
  const { login, register, forgotPassword } = useApp();
  const [, setLocation] = useLocation();
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [showRegisterPassword, setShowRegisterPassword] = useState(false);
  const [activeTab, setActiveTab] = useState("login");

  const [loginData, setLoginData] = useState({ email: "", password: "" });
  const [forgotPasswordData, setForgotPasswordData] = useState({ email: "" });
  const [registerData, setRegisterData] = useState({
    email: "",
    password: "",
    name: "",
    programme: "SEN",
    level: "100",
    modeOfEntry: "UTME",
    yearOfEntry: "2022",
    matricNumber: "",
  });

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);
    try {
      await login(loginData.email, loginData.password);
      setLocation("/dashboard");
    } catch (err: any) {
      setError(err.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    if (!registerData.email) return setError("Email is required");
    if (!registerData.password || registerData.password.length < 6)
      return setError("Password must be at least 6 characters");
    if (!registerData.name) return setError("Full name is required");
    if (!registerData.modeOfEntry) return setError("Mode of entry is required");
    if (!registerData.yearOfEntry) return setError("Year of entry is required");
    setLoading(true);
    try {
      await register(registerData);
      setLocation("/dashboard");
    } catch (err: any) {
      setError(err.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);
    try {
      await forgotPassword(forgotPasswordData.email);
      setSuccess("Password reset link sent! Check your email inbox.");
      setForgotPasswordData({ email: "" });
      // Switch back to login tab after 3 seconds
      setTimeout(() => {
        setActiveTab("login");
        setSuccess("");
      }, 3000);
    } catch (err: any) {
      setError(err.message || "Failed to send reset email");
    } finally {
      setLoading(false);
    }
  };

  const fieldClass =
    "h-10 text-sm border-slate-200 dark:border-slate-700 focus-visible:ring-[#379C94]/20 focus-visible:border-[#379C94] bg-white dark:bg-slate-900";
  const labelClass =
    "text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wide";

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 p-4">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="w-full max-w-md"
      >
        {/* Logo / Brand */}
        <div className="text-center mb-8">
          <div className="flex items-center w-full justify-center gap-3">
            <img
              src={logo}
              alt="logo"
              className="w-64 h-auto cursor-pointer hover:scale-105 transition-transform ease-in-out duration-150"
              onClick={() => setLocation("/")}
            />
          </div>
        </div>

        {/* Card */}
        <Card className="border border-slate-200/80 dark:border-slate-700/60 bg-white dark:bg-slate-900 shadow-sm overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#379C94] via-teal-400 to-cyan-300" />

          <Tabs
            value={activeTab}
            onValueChange={setActiveTab}
            className="w-full"
          >
            <CardHeader className="pb-0 pt-6 px-6">
              <TabsList className="grid w-full grid-cols-2 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-1 rounded-xl h-auto gap-1">
                <TabsTrigger
                  value="login"
                  className="rounded-lg py-2 text-sm font-semibold text-slate-500 dark:text-slate-400 transition-all
                    data-[state=active]:bg-[#379C94] data-[state=active]:text-white data-[state=active]:shadow-md data-[state=active]:shadow-[#379C94]/25"
                >
                  Sign In
                </TabsTrigger>
                <TabsTrigger
                  value="register"
                  className="rounded-lg py-2 text-sm font-semibold text-slate-500 dark:text-slate-400 transition-all
                    data-[state=active]:bg-[#379C94] data-[state=active]:text-white data-[state=active]:shadow-md data-[state=active]:shadow-[#379C94]/25"
                >
                  Register
                </TabsTrigger>
              </TabsList>
            </CardHeader>

            {/* Alerts */}
            <AnimatePresence mode="wait">
              {error && (
                <motion.div
                  key="error"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="px-6 pt-4"
                >
                  <div className="flex items-start gap-3 p-3.5 rounded-xl border border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-900/20">
                    <AlertCircle className="h-4 w-4 text-red-500 flex-shrink-0 mt-0.5" />
                    <p className="text-xs font-medium text-red-700 dark:text-red-400">
                      {error}
                    </p>
                  </div>
                </motion.div>
              )}
              {success && (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="px-6 pt-4"
                >
                  <div className="flex items-start gap-3 p-3.5 rounded-xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-900/20">
                    <CheckCircle2 className="h-4 w-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                    <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                      {success}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Login Tab */}
            <TabsContent value="login">
              <form onSubmit={handleLogin}>
                <CardContent className="space-y-4 px-6 pt-5 pb-4">
                  <div className="space-y-1.5">
                    <Label htmlFor="login-email" className={labelClass}>
                      Email
                    </Label>
                    <Input
                      id="login-email"
                      type="email"
                      placeholder="your@email.com"
                      required
                      value={loginData.email}
                      onChange={(e) =>
                        setLoginData({ ...loginData, email: e.target.value })
                      }
                      className={fieldClass}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="login-password" className={labelClass}>
                      Password
                    </Label>
                    <div className="relative">
                      <Input
                        id="login-password"
                        type={showLoginPassword ? "text" : "password"}
                        placeholder="Enter your password"
                        required
                        value={loginData.password}
                        onChange={(e) =>
                          setLoginData({
                            ...loginData,
                            password: e.target.value,
                          })
                        }
                        className={`${fieldClass} pr-10`}
                      />
                      <button
                        type="button"
                        onClick={() => setShowLoginPassword(!showLoginPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
                      >
                        {showLoginPassword ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="text-right">
                    <button
                      type="button"
                      onClick={() => setActiveTab("forgot")}
                      className="text-xs text-[#379C94] hover:text-[#2d8079] font-medium transition-colors"
                    >
                      Forgot password?
                    </button>
                  </div>
                </CardContent>
                <CardFooter className="px-6 pb-6 pt-0">
                  <Button
                    type="submit"
                    className="w-full bg-[#379C94] hover:bg-[#2d8079] text-white shadow-sm shadow-[#379C94]/20 transition-all"
                    disabled={loading}
                  >
                    {loading ? "Signing in..." : "Sign In"}
                  </Button>
                </CardFooter>
              </form>
            </TabsContent>

            {/* Register Tab */}
            <TabsContent value="register">
              <form onSubmit={handleRegister}>
                <CardContent className="space-y-4 px-6 pt-5 pb-4">
                  <div className="space-y-1.5">
                    <Label htmlFor="reg-email" className={labelClass}>
                      Email
                    </Label>
                    <Input
                      id="reg-email"
                      type="email"
                      placeholder="your@email.com"
                      required
                      value={registerData.email}
                      onChange={(e) =>
                        setRegisterData({
                          ...registerData,
                          email: e.target.value,
                        })
                      }
                      className={fieldClass}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="reg-password" className={labelClass}>
                      Password
                    </Label>
                    <div className="relative">
                      <Input
                        id="reg-password"
                        type={showRegisterPassword ? "text" : "password"}
                        placeholder="Min. 6 characters"
                        required
                        minLength={6}
                        value={registerData.password}
                        onChange={(e) =>
                          setRegisterData({
                            ...registerData,
                            password: e.target.value,
                          })
                        }
                        className={`${fieldClass} pr-10`}
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setShowRegisterPassword(!showRegisterPassword)
                        }
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
                      >
                        {showRegisterPassword ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="name" className={labelClass}>
                      Full Name
                    </Label>
                    <Input
                      id="name"
                      placeholder="e.g. Ibrahim Musa"
                      required
                      value={registerData.name}
                      onChange={(e) =>
                        setRegisterData({
                          ...registerData,
                          name: e.target.value,
                        })
                      }
                      className={fieldClass}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <Label className={labelClass}>Programme</Label>
                      <Select
                        value={registerData.programme}
                        onValueChange={(v) =>
                          setRegisterData({ ...registerData, programme: v })
                        }
                      >
                        <SelectTrigger className={fieldClass}>
                          <SelectValue placeholder="Select" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="SEN">
                            Software Engineering
                          </SelectItem>
                          <SelectItem value="CYB">Cybersecurity</SelectItem>
                          <SelectItem value="CMP">Computer Science</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-1.5">
                      <Label className={labelClass}>Level</Label>
                      <Select
                        value={registerData.level}
                        onValueChange={(v) =>
                          setRegisterData({ ...registerData, level: v })
                        }
                      >
                        <SelectTrigger className={fieldClass}>
                          <SelectValue placeholder="Select" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="100">100 Level</SelectItem>
                          <SelectItem value="200">200 Level</SelectItem>
                          <SelectItem value="300">300 Level</SelectItem>
                          <SelectItem value="400">400 Level</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <Label htmlFor="yearOfEntry" className={labelClass}>
                        Year of Entry
                      </Label>
                      <Input
                        id="yearOfEntry"
                        placeholder="e.g. 2022"
                        required
                        value={registerData.yearOfEntry}
                        onChange={(e) =>
                          setRegisterData({
                            ...registerData,
                            yearOfEntry: e.target.value,
                          })
                        }
                        className={fieldClass}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label className={labelClass}>Mode of Entry</Label>
                      <Select
                        value={registerData.modeOfEntry}
                        onValueChange={(v) =>
                          setRegisterData({ ...registerData, modeOfEntry: v })
                        }
                      >
                        <SelectTrigger className={fieldClass}>
                          <SelectValue placeholder="Select" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="UTME">UTME</SelectItem>
                          <SelectItem value="DirectEntry">
                            Direct Entry
                          </SelectItem>
                          <SelectItem value="Transfer100">
                            Transfer (100)
                          </SelectItem>
                          <SelectItem value="Transfer200">
                            Transfer (200)
                          </SelectItem>
                          <SelectItem value="Transfer300">
                            Transfer (300)
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="matric" className={labelClass}>
                      Matric Number (Optional)
                    </Label>
                    <Input
                      id="matric"
                      placeholder="e.g. 2022SEN001"
                      value={registerData.matricNumber}
                      onChange={(e) =>
                        setRegisterData({
                          ...registerData,
                          matricNumber: e.target.value,
                        })
                      }
                      className={fieldClass}
                    />
                  </div>
                </CardContent>
                <CardFooter className="px-6 pb-6 pt-0">
                  <Button
                    type="submit"
                    className="w-full bg-[#379C94] hover:bg-[#2d8079] text-white shadow-sm shadow-[#379C94]/20 transition-all"
                    disabled={loading}
                  >
                    {loading ? "Creating account..." : "Create Account"}
                  </Button>
                </CardFooter>
              </form>
            </TabsContent>

            {/* Forgot Password Tab (hidden but accessible) */}
            <TabsContent value="forgot">
              <form onSubmit={handleForgotPassword}>
                <CardContent className="space-y-4 px-6 pt-5 pb-4">
                  <div className="space-y-1 mb-1">
                    <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                      Reset your password
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      We'll send a reset link to your registered email.
                    </p>
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="forgot-email" className={labelClass}>
                      Email Address
                    </Label>
                    <Input
                      id="forgot-email"
                      type="email"
                      placeholder="your@email.com"
                      required
                      value={forgotPasswordData.email}
                      onChange={(e) =>
                        setForgotPasswordData({ email: e.target.value })
                      }
                      className={fieldClass}
                    />
                  </div>
                </CardContent>
                <CardFooter className="px-6 pb-6 pt-0 flex flex-col gap-2">
                  <Button
                    type="submit"
                    className="w-full bg-[#379C94] hover:bg-[#2d8079] text-white shadow-sm shadow-[#379C94]/20 transition-all"
                    disabled={loading}
                  >
                    {loading ? "Sending..." : "Send Reset Link"}
                  </Button>
                  <button
                    type="button"
                    onClick={() => setActiveTab("login")}
                    className="text-xs text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-300 transition-colors"
                  >
                    Back to Sign In
                  </button>
                </CardFooter>
              </form>
            </TabsContent>
          </Tabs>
        </Card>

        <p className="text-center text-xs text-slate-400 dark:text-slate-600 mt-6">
          Al-Hikmah University · Student Academic Portal
        </p>
      </motion.div>
    </div>
  );
}
