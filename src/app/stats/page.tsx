"use client";

import { motion } from "framer-motion";
import { Flame, Trophy, Target, Award, Crown, TrendingUp } from "lucide-react";

export default function StatsPage() {
  const stats = [
    { label: "Current Streak", value: "12 Days", icon: Flame, color: "text-orange-500", bg: "bg-orange-500/10" },
    { label: "Global Rank", value: "Top 5%", icon: Crown, color: "text-yellow-500", bg: "bg-yellow-500/10" },
    { label: "Total Hours", value: "148h", icon: Target, color: "text-blue-500", bg: "bg-blue-500/10" },
    { label: "Completed", value: "8 Courses", icon: Award, color: "text-purple-500", bg: "bg-purple-500/10" },
  ];

  return (
    <div className="flex-1 p-8 pt-24 lg:pt-8 w-full max-w-7xl mx-auto space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-white mb-2">My Statistics</h1>
        <p className="text-gray-400">Track your learning journey and compare with peers.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="p-6 rounded-3xl bg-card border border-card-border relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
              <stat.icon className={`w-24 h-24 ${stat.color} -mt-4 -mr-4`} />
            </div>
            
            <div className={`w-12 h-12 rounded-2xl ${stat.bg} flex items-center justify-center mb-6`}>
              <stat.icon className={`w-6 h-6 ${stat.color}`} />
            </div>
            
            <div className="relative z-10">
              <p className="text-sm font-medium text-gray-400 mb-1">{stat.label}</p>
              <h2 className="text-3xl font-bold text-white">{stat.value}</h2>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Weekly Activity Chart (Mock) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-2 p-6 rounded-3xl bg-card border border-card-border"
        >
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-primary" />
              Weekly Learning Hours
            </h2>
          </div>
          
          <div className="h-64 flex items-end justify-between gap-2">
            {[3, 5, 2, 8, 4, 7, 6].map((hours, i) => (
              <div key={i} className="w-full flex flex-col items-center gap-4">
                <div className="w-full relative group">
                  <motion.div 
                    initial={{ height: 0 }}
                    animate={{ height: `${(hours / 10) * 100}%` }}
                    transition={{ delay: 0.5 + (i * 0.1), type: "spring", stiffness: 50 }}
                    className="w-full bg-primary/20 rounded-t-lg group-hover:bg-primary/40 transition-colors"
                  />
                  {/* Tooltip */}
                  <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                    {hours}h
                  </div>
                </div>
                <span className="text-sm text-gray-400 font-medium uppercase">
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
          transition={{ delay: 0.5 }}
          className="p-6 rounded-3xl bg-card border border-card-border"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Trophy className="w-5 h-5 text-yellow-500" />
              Top Learners
            </h2>
          </div>
          
          <div className="space-y-4">
            {[
              { name: "Alex Chen", points: "12,450", avatar: "AC" },
              { name: "Sarah Miller", points: "11,200", avatar: "SM" },
              { name: "You", points: "9,850", avatar: "ME", isUser: true },
              { name: "David Kim", points: "9,100", avatar: "DK" },
            ].map((user, i) => (
              <div key={i} className={`flex items-center justify-between p-3 rounded-xl ${user.isUser ? 'bg-primary/10 border border-primary/20' : ''}`}>
                <div className="flex items-center gap-3">
                  <span className="text-gray-500 font-bold w-4">{i + 1}</span>
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${user.isUser ? 'bg-primary text-white' : 'bg-gray-800 text-gray-300'}`}>
                    {user.avatar}
                  </div>
                  <span className={`font-medium ${user.isUser ? 'text-primary' : 'text-white'}`}>{user.name}</span>
                </div>
                <span className="text-sm text-gray-400 font-bold">{user.points}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
