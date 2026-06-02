"use client";

import { motion } from "framer-motion";
import { Flame } from "lucide-react";

export function HeroTile() {
  return (
    <div className="h-full w-full p-8 flex flex-col justify-between relative z-10 bg-gradient-to-br from-[#0a0a0a] to-[#121212]">
      <div className="absolute inset-0 bg-grain z-0 pointer-events-none opacity-50 mix-blend-overlay" />
      
      {/* Decorative Glow */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
      
      <div className="relative z-10 space-y-2">
        <h2 className="text-4xl font-bold tracking-tight text-white">
          Welcome back, <span className="text-primary">Alex</span>
        </h2>
        <p className="text-gray-400 text-lg">Ready to conquer your goals today?</p>
      </div>

      <div className="relative z-10 flex items-center gap-4 mt-auto pt-6 border-t border-card-border/50">
        <div className="p-3 bg-orange-500/10 rounded-2xl">
          <Flame className="w-8 h-8 text-orange-500" />
        </div>
        <div>
          <p className="text-sm text-gray-400 font-medium uppercase tracking-wider">Current Streak</p>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-white">12</span>
            <span className="text-gray-400 font-medium">days</span>
          </div>
        </div>
      </div>
    </div>
  );
}
