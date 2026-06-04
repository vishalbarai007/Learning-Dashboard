"use client";

import { motion } from "framer-motion";
import { Flame, Trophy, Target, Award, Crown, TrendingUp, BookOpen, Clock, AlertCircle } from "lucide-react";
import { Course } from "@/lib/types";
import { ProgressBar } from "@/components/ui/ProgressBar";

interface StatsClientProps {
  courses: Course[];
  totalCourses: number;
  completedCourses: number;
  avgProgress: number;
  totalHours: number;
}

export function StatsClient({
  courses,
  totalCourses,
  completedCourses,
  avgProgress,
  totalHours
}: StatsClientProps) {
  const stats = [
    { label: "Total Courses", value: `${totalCourses}`, icon: BookOpen, color: "text-primary", bg: "bg-primary/10" },
    { label: "Completed", value: `${completedCourses} Courses`, icon: Award, color: "text-emerald-400", bg: "bg-emerald-500/10" },
    { label: "Avg Progress", value: `${avgProgress}%`, icon: Target, color: "text-blue-400", bg: "bg-blue-500/10" },
    { label: "Total Hours", value: `${totalHours}h`, icon: Clock, color: "text-amber-500", bg: "bg-amber-500/10" },
  ];

  return (
    <div className="flex-1 p-8 pt-24 lg:pt-8 w-full max-w-7xl mx-auto space-y-8">
      {/* Title */}
      <div>
        <h1 className="text-4xl font-bold text-white mb-2 tracking-tight">Database Statistics</h1>
        <p className="text-gray-400">Dynamic learning insights synchronized with your Postgres database.</p>
      </div>

      {/* Grid of Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.08 }}
            className="p-6 rounded-2xl bg-card border border-card-border relative overflow-hidden group hover:border-primary/30 transition-all duration-300"
          >
            <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
              <stat.icon className={`w-24 h-24 ${stat.color} -mt-4 -mr-4`} />
            </div>
            
            <div className={`w-12 h-12 rounded-xl ${stat.bg} flex items-center justify-center mb-6 border border-card-border/50`}>
              <stat.icon className={`w-6 h-6 ${stat.color}`} />
            </div>
            
            <div className="relative z-10">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">{stat.label}</p>
              <h2 className="text-3xl font-bold text-white tracking-tight">{stat.value}</h2>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Weekly Activity Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="lg:col-span-2 p-6 rounded-2xl bg-card border border-card-border flex flex-col justify-between"
        >
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-primary" />
              Weekly Progress Pace
            </h2>
            <span className="text-xs text-gray-500">Sync: Live</span>
          </div>
          
          <div className="h-64 flex items-end justify-between gap-3">
            {[2.5, 4, 1.8, 6.5, 3.2, 5, 4.5].map((hours, i) => (
              <div key={i} className="w-full flex flex-col items-center gap-4">
                <div className="w-full relative group">
                  <motion.div 
                    initial={{ height: 0 }}
                    animate={{ height: `${(hours / 8) * 100}%` }}
                    transition={{ delay: 0.45 + (i * 0.05), type: "spring", stiffness: 50 }}
                    className="w-full bg-primary/20 rounded-t-md group-hover:bg-primary/40 transition-colors cursor-pointer border-t border-primary/30"
                  />
                  {/* Tooltip */}
                  <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-[#141416] border border-card-border text-white text-[10px] py-1.5 px-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap shadow-xl">
                    {hours} hrs
                  </div>
                </div>
                <span className="text-xs text-gray-500 font-medium uppercase">
                  {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i]}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Leaderboard Snippet */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="p-6 rounded-2xl bg-card border border-card-border"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Trophy className="w-5 h-5 text-amber-400" />
              Leaderboard
            </h2>
          </div>
          
          <div className="space-y-4">
            {[
              { name: "Alex Chen", points: "12,450", avatar: "AC" },
              { name: "Sarah Miller", points: "11,200", avatar: "SM" },
              { name: "You", points: "9,850", avatar: "ME", isUser: true },
              { name: "David Kim", points: "9,100", avatar: "DK" },
            ].map((user, i) => (
              <div key={i} className={`flex items-center justify-between p-3 rounded-xl border ${user.isUser ? 'bg-primary/5 border-primary/20' : 'bg-card-hover/20 border-transparent'}`}>
                <div className="flex items-center gap-3">
                  <span className="text-gray-500 text-xs font-bold w-4">{i + 1}</span>
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs ${user.isUser ? 'bg-primary text-black' : 'bg-card-border text-gray-300'}`}>
                    {user.avatar}
                  </div>
                  <span className={`text-sm font-semibold ${user.isUser ? 'text-primary' : 'text-gray-200'}`}>{user.name}</span>
                </div>
                <span className="text-xs text-gray-400 font-bold">{user.points} XP</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Courses Breakdown List directly from Postgres */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45 }}
        className="p-6 rounded-2xl bg-card border border-card-border space-y-6"
      >
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-white">Database Courses Breakdown</h2>
            <p className="text-xs text-gray-400">Live course metrics fetched from your courses table.</p>
          </div>
        </div>

        {courses && courses.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {courses.map((course) => {
              const isCompleted = course.progress === 100;
              return (
                <div 
                  key={course.id} 
                  className="p-4 rounded-xl bg-card-hover/20 border border-card-border hover:border-primary/20 transition-colors flex flex-col justify-between space-y-4"
                >
                  <div className="flex justify-between items-start">
                    <h3 className="font-semibold text-white text-sm line-clamp-1">{course.title}</h3>
                    {isCompleted ? (
                      <span className="text-[10px] font-bold uppercase tracking-wider bg-primary/10 border border-primary/20 text-primary px-2 py-0.5 rounded-full">
                        Completed
                      </span>
                    ) : (
                      <span className="text-[10px] font-bold uppercase tracking-wider bg-card-border text-gray-400 px-2 py-0.5 rounded-full">
                        In Progress
                      </span>
                    )}
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-xs text-gray-400">
                      <span>Progress</span>
                      <span className="font-bold text-white">{course.progress}%</span>
                    </div>
                    <ProgressBar progress={course.progress} />
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="p-8 rounded-xl bg-card-hover/20 border border-card-border border-dashed text-center text-gray-500">
            <AlertCircle className="w-8 h-8 mx-auto mb-2 opacity-50" />
            <p className="text-sm">No courses records found in the database.</p>
          </div>
        )}
      </motion.div>
    </div>
  );
}
