"use client";

import { motion } from "framer-motion";
import { ArrowRight, BookOpen, Database, Activity, BarChart3, GraduationCap } from "lucide-react";
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center min-h-[calc(100vh-2rem)] p-8 relative overflow-hidden bg-background">
      {/* Supabase-style Architectural SVG Background Grid */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20 [mask-image:radial-gradient(ellipse_at_center,white_transparent_80%)]">
        <svg className="w-full h-full stroke-card-border" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Decorative Radial Green Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-primary/10 rounded-full blur-[120px] pointer-events-none z-0" />

      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="max-w-4xl w-full text-center relative z-10 space-y-8"
      >
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-card border border-card-border shadow-md">
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <span className="text-xs font-semibold text-gray-300 tracking-wide">
            Powered by Supabase Database
          </span>
        </div>

        {/* Hero Title */}
        <div className="space-y-4">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white leading-tight">
            The Developer-Native{" "}
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary to-emerald-400">
              Learning Dashboard
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed font-normal">
            Nexus Edu is a high-fidelity learning management hub. Track course roadmaps, visualize learning streaks, and analyze dynamic metrics connected to a Postgres backend.
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Link href="/dashboard">
            <button className="px-6 py-3.5 rounded-lg bg-primary text-black font-semibold flex items-center gap-2 hover:bg-primary/90 transition-all shadow-lg hover:shadow-primary/20 cursor-pointer text-sm">
              Go to Dashboard
              <ArrowRight className="w-4 h-4" />
            </button>
          </Link>
          <Link href="/stats">
            <button className="px-6 py-3.5 rounded-lg bg-[#141416] text-white font-semibold flex items-center gap-2 border border-card-border hover:bg-card-hover transition-colors cursor-pointer text-sm">
              View Database Stats
            </button>
          </Link>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left pt-16">
          {[
            {
              icon: Database,
              title: "Postgres Dynamic Sync",
              desc: "Stats page fetches data directly from active database tables using Supabase JS client.",
              color: "text-primary",
              bg: "bg-primary/10",
              border: "border-primary/20"
            },
            {
              icon: Activity,
              title: "Interactive Activity",
              desc: "GitHub-style commit grids representing learning hours with hover tooltips and dynamic color intensities.",
              color: "text-emerald-400",
              bg: "bg-emerald-500/10",
              border: "border-emerald-500/10"
            },
            {
              icon: BarChart3,
              title: "Dynamic Metrics",
              desc: "Computes course completion rates, active enrollment stats, and learning speed straight from course data.",
              color: "text-primary",
              bg: "bg-primary/10",
              border: "border-primary/20"
            }
          ].map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 + (i * 0.08), duration: 0.5 }}
              className="p-6 rounded-2xl bg-card/60 border border-card-border backdrop-blur-sm hover:border-card-border/80 transition-colors group relative overflow-hidden"
            >
              {/* Corner accent glow */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full blur-2xl pointer-events-none group-hover:bg-primary/10 transition-colors" />
              
              <div className={`w-10 h-10 rounded-xl ${feature.bg} border ${feature.border} flex items-center justify-center mb-4`}>
                <feature.icon className={`w-5 h-5 ${feature.color}`} />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{feature.title}</h3>
              <p className="text-sm text-gray-405 leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
