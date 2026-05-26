"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Zap,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Github,
  Activity,
  Cpu,
  Shield,
  BarChart3,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { useRouter } from "next/navigation";

const features = [
  {
    icon: Activity,
    title: "Real-time Monitoring",
    description: "Track energy consumption across all nodes instantly",
  },
  {
    icon: Cpu,
    title: "Edge AI Processing",
    description: "On-device intelligence for zero-latency decisions",
  },
  {
    icon: Shield,
    title: "Anomaly Detection",
    description: "AI-powered alerts for unusual patterns",
  },
  {
    icon: BarChart3,
    title: "Smart Analytics",
    description: "Predictive insights to optimize consumption",
  },
];

// Animated particles for the energy orb - blue AND green colors
function EnergyParticle({ delay, duration, radius, size }: { delay: number; duration: number; radius: number; size: number }) {
  const colors = ["bg-blue-400", "bg-green-400", "bg-emerald-400", "bg-blue-500"];
  const colorClass = colors[Math.floor(delay * 10) % colors.length];
  
  return (
    <motion.div
      className={`absolute rounded-full ${colorClass}`}
      style={{
        width: size,
        height: size,
        left: "50%",
        top: "50%",
        marginLeft: -size / 2,
        marginTop: -size / 2,
      }}
      animate={{
        x: [0, Math.cos(delay * Math.PI * 2) * radius, 0],
        y: [0, Math.sin(delay * Math.PI * 2) * radius, 0],
        opacity: [0.2, 1, 0.2],
        scale: [0.5, 1.2, 0.5],
      }}
      transition={{
        duration: duration,
        repeat: Infinity,
        delay: delay,
        ease: "easeInOut",
      }}
    />
  );
}

// Orbital ring component with atom-like electron
function OrbitalRing({ radius, duration, clockwise = true, opacity = 0.3, color = "blue" }: { radius: number; duration: number; clockwise?: boolean; opacity?: number; color?: "blue" | "green" }) {
  const borderColor = color === "blue" ? "border-blue-500" : "border-green-500";
  const dotColor = color === "blue" ? "bg-blue-400" : "bg-green-400";
  const glowColor = color === "blue" ? "rgba(59, 130, 246, 0.6)" : "rgba(34, 197, 94, 0.6)";
  
  return (
    <motion.div
      className={`absolute rounded-full border ${borderColor}`}
      style={{
        width: radius * 2,
        height: radius * 2,
        left: "50%",
        top: "50%",
        marginLeft: -radius,
        marginTop: -radius,
        opacity,
      }}
      animate={{
        rotate: clockwise ? 360 : -360,
      }}
      transition={{
        duration,
        repeat: Infinity,
        ease: "linear",
      }}
    >
      {/* Orbiting electron/atom */}
      <motion.div
        className={`absolute w-3 h-3 rounded-full ${dotColor}`}
        style={{
          top: -6,
          left: "50%",
          marginLeft: -6,
          boxShadow: `0 0 12px 3px ${glowColor}`,
        }}
      />
    </motion.div>
  );
}

// Main energy orb visualization - blue AND green gradient
function EnergyOrb() {
  const particles = Array.from({ length: 16 }, (_, i) => ({
    delay: i * 0.25,
    duration: 3 + Math.random() * 2,
    radius: 70 + Math.random() * 50,
    size: 3 + Math.random() * 5,
  }));

  return (
    <div className="relative w-96 h-96 flex items-center justify-center">
      {/* Glow effect - blue and green */}
      <div className="absolute w-56 h-56 rounded-full bg-blue-500/20 blur-3xl" />
      <div className="absolute w-40 h-40 rounded-full bg-green-500/25 blur-2xl" />
      <div className="absolute w-32 h-32 rounded-full bg-emerald-400/20 blur-xl" />
      
      {/* Orbital rings - alternating blue and green */}
      <OrbitalRing radius={160} duration={25} clockwise={true} opacity={0.15} color="blue" />
      <OrbitalRing radius={130} duration={18} clockwise={false} opacity={0.2} color="green" />
      <OrbitalRing radius={100} duration={12} clockwise={true} opacity={0.3} color="blue" />
      <OrbitalRing radius={70} duration={8} clockwise={false} opacity={0.35} color="green" />
      
      {/* Floating particles */}
      {particles.map((p, i) => (
        <EnergyParticle key={i} {...p} />
      ))}
      
      {/* Core - blue to green gradient */}
      <motion.div
        className="relative z-10 w-28 h-28 rounded-full bg-gradient-to-br from-blue-500 via-emerald-500 to-green-500 flex items-center justify-center"
        style={{
          boxShadow: "0 0 80px 20px rgba(34, 197, 94, 0.3), 0 0 40px 10px rgba(59, 130, 246, 0.3)",
        }}
        animate={{
          scale: [1, 1.08, 1],
        }}
        transition={{
          duration: 2.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <Zap className="w-12 h-12 text-white" />
      </motion.div>
      
      {/* Pulsing rings from core - alternating colors */}
      {[1, 2, 3].map((i) => (
        <motion.div
          key={i}
          className={`absolute rounded-full border ${i % 2 === 0 ? 'border-green-400/40' : 'border-blue-400/40'}`}
          style={{
            width: 112,
            height: 112,
          }}
          animate={{
            scale: [1, 3],
            opacity: [0.6, 0],
          }}
          transition={{
            duration: 3.5,
            repeat: Infinity,
            delay: i * 1.2,
            ease: "easeOut",
          }}
        />
      ))}
    </div>
  );
}

// Live stat display
function LiveStat({ value, label, suffix }: { value: string; label: string; suffix?: string }) {
  return (
    <motion.div
      className="text-center"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="text-3xl font-bold text-white">
        {value}
        {suffix && <span className="text-green-400 text-xl ml-1">{suffix}</span>}
      </div>
      <div className="text-sm text-neutral-400 mt-1">{label}</div>
    </motion.div>
  );
}

export default function LoginPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [currentPower, setCurrentPower] = useState(2847);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentPower(prev => prev + Math.floor(Math.random() * 20) - 10);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1200));
    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen flex bg-black">
      {/* Left Panel - Visual */}
      <div className="hidden lg:flex lg:w-[55%] relative overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-neutral-950 via-black to-green-950/10" />
        
        {/* Grid pattern */}
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `linear-gradient(rgba(34, 197, 94, 0.1) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(59, 130, 246, 0.1) 1px, transparent 1px)`,
            backgroundSize: '50px 50px',
          }}
        />
        
        <div className="relative z-10 flex flex-col justify-between p-12 w-full">
          {/* Logo */}
          <motion.div 
            className="flex items-center gap-3"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-500 to-green-500 flex items-center justify-center shadow-lg shadow-green-500/30">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-white">
              GridSense<span className="text-green-400">AI</span>
            </span>
          </motion.div>

          {/* Center - Energy Orb */}
          <div className="flex-1 flex flex-col items-center justify-center -mt-8">
            <EnergyOrb />
            
            {/* Live Stats below orb */}
            <motion.div 
              className="flex gap-12 mt-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.5 }}
            >
              <LiveStat value={currentPower.toLocaleString()} label="Active Watts" suffix="W" />
              <LiveStat value="847" label="Buildings Connected" />
              <LiveStat value="24.7" label="MWh Saved Today" suffix="%" />
            </motion.div>
          </div>

          {/* Features Grid */}
          <motion.div 
            className="grid grid-cols-2 gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            {features.map((feature, i) => (
              <motion.div
                key={i}
                className="flex items-start gap-3 p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
                whileHover={{ scale: 1.02 }}
              >
                <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center flex-shrink-0">
                  <feature.icon className="w-5 h-5 text-green-400" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-white">{feature.title}</h3>
                  <p className="text-xs text-neutral-400 mt-0.5">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Right Panel - Login Form */}
      <div className="w-full lg:w-[45%] flex items-center justify-center p-6 bg-neutral-950">
        <motion.div 
          className="w-full max-w-md"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Mobile logo */}
          <div className="lg:hidden mb-10 flex items-center justify-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-green-500 flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-white">
              GridSense<span className="text-green-400">AI</span>
            </span>
          </div>

          {/* Form header */}
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-white">
              Welcome back
            </h2>
            <p className="mt-2 text-neutral-400">
              Sign in to access your energy dashboard
            </p>
          </div>

          {/* Login form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm text-neutral-300">
                Email address
              </Label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-500" />
                <Input
                  id="email"
                  type="email"
                  placeholder="name@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-12 h-12 bg-neutral-900 border-neutral-800 text-white placeholder:text-neutral-500 focus:border-green-500 focus:ring-green-500/20"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password" className="text-sm text-neutral-300">
                  Password
                </Label>
                <Link
                  href="#"
                  className="text-sm text-green-400 hover:text-green-300 transition-colors"
                >
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-500" />
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-12 pr-12 h-12 bg-neutral-900 border-neutral-800 text-white placeholder:text-neutral-500 focus:border-green-500 focus:ring-green-500/20"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-neutral-300 transition-colors"
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              className="w-full h-12 bg-gradient-to-r from-blue-500 to-green-500 hover:from-blue-600 hover:to-green-600 text-white font-semibold shadow-lg shadow-green-500/30 transition-all duration-200"
              disabled={isLoading}
            >
              {isLoading ? (
                <motion.div
                  className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                />
              ) : (
                <>
                  Sign in to Dashboard
                  <ArrowRight className="ml-2 w-5 h-5" />
                </>
              )}
            </Button>
          </form>

          {/* Divider */}
          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-neutral-800" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="bg-neutral-950 px-4 text-neutral-500">
                or continue with
              </span>
            </div>
          </div>

          {/* Social login */}
          <div className="grid grid-cols-2 gap-4">
            <Button
              type="button"
              variant="outline"
              className="h-12 bg-neutral-900 border-neutral-800 text-white hover:bg-neutral-800 hover:border-neutral-700 transition-all"
            >
              <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                <path
                  fill="currentColor"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="currentColor"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="currentColor"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="currentColor"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              Google
            </Button>
            <Button
              type="button"
              variant="outline"
              className="h-12 bg-neutral-900 border-neutral-800 text-white hover:bg-neutral-800 hover:border-neutral-700 transition-all"
            >
              <Github className="w-5 h-5 mr-2" />
              GitHub
            </Button>
          </div>

          {/* Sign up link */}
          <p className="mt-8 text-center text-neutral-400">
            {"Don't have an account? "}
            <Link href="#" className="text-green-400 font-medium hover:text-green-300 transition-colors">
              Get started free
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
