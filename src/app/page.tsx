"use client";

import { motion } from "framer-motion";
import { ArrowRight, BookOpen, GraduationCap, Trophy } from "lucide-react";
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center min-h-[calc(100vh-2rem)] p-8 relative overflow-hidden">
      {/* Abstract Background Elements */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary/20 rounded-full blur-[128px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-purple-500/20 rounded-full blur-[128px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="max-w-4xl w-full text-center relative z-10"
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card border border-card-border mb-8 shadow-sm">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <span className="text-sm font-medium text-gray-300">New learning paths available</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6">
          Master new skills with{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-400">
            Nexus Edu
          </span>
        </h1>
        
        <p className="text-lg md:text-xl text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed">
          The next-generation learning platform designed to help you track your progress, build streaks, and achieve your educational goals faster than ever.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20">
          <Link href="/dashboard">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 rounded-full bg-primary text-primary-foreground font-semibold flex items-center gap-2 hover:bg-primary/90 transition-colors shadow-lg shadow-primary/25"
            >
              Go to Dashboard
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </Link>
          <Link href="/stats">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 rounded-full bg-card text-white font-semibold flex items-center gap-2 border border-card-border hover:bg-card-hover transition-colors"
            >
              View My Stats
            </motion.button>
          </Link>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          {[
            {
              icon: BookOpen,
              title: "Interactive Courses",
              desc: "Follow structured roadmaps with visual progress tracking for every module.",
              color: "text-blue-400",
              bg: "bg-blue-500/10"
            },
            {
              icon: Trophy,
              title: "Build Streaks",
              desc: "Stay motivated with daily learning streaks and beautiful activity graphs.",
              color: "text-amber-400",
              bg: "bg-amber-500/10"
            },
            {
              icon: GraduationCap,
              title: "Achieve Mastery",
              desc: "Complete comprehensive projects to rank up and prove your new skills.",
              color: "text-purple-400",
              bg: "bg-purple-500/10"
            }
          ].map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + (i * 0.1), duration: 0.5 }}
              className="p-6 rounded-3xl bg-card/50 border border-card-border backdrop-blur-sm"
            >
              <div className={`w-12 h-12 rounded-2xl ${feature.bg} flex items-center justify-center mb-4`}>
                <feature.icon className={`w-6 h-6 ${feature.color}`} />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
              <p className="text-gray-400 leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
