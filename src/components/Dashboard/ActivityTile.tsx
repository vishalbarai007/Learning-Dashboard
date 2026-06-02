"use client";

import { motion } from "framer-motion";
import { Activity } from "lucide-react";

export function ActivityTile() {
  // Generate mock data for the contribution graph
  const weeks = 12;
  const daysPerWeek = 7;
  const mockContributions = Array.from({ length: weeks * daysPerWeek }).map((_, i) => 
    // Use a deterministic calculation to avoid hydration mismatch
    ((i * 13) + (i % 7) * 5) % 5 
  );

  const getColor = (intensity: number) => {
    switch (intensity) {
      case 0: return "bg-card-border/50";
      case 1: return "bg-primary/20";
      case 2: return "bg-primary/40";
      case 3: return "bg-primary/70";
      case 4: return "bg-primary";
      default: return "bg-card-border/50";
    }
  };

  return (
    <div className="h-full w-full p-6 flex flex-col relative z-10 bg-gradient-to-br from-[#0a0a0a] to-[#121212]">
      <div className="absolute inset-0 bg-grain z-0 pointer-events-none opacity-50 mix-blend-overlay" />
      
      <div className="relative z-10 flex items-center gap-3 mb-6">
        <div className="p-2.5 bg-green-500/10 rounded-xl">
          <Activity className="w-5 h-5 text-green-500" />
        </div>
        <h3 className="text-lg font-semibold text-white">Learning Activity</h3>
      </div>

      <div className="relative z-10 flex-1 flex flex-col justify-end">
        <div className="flex gap-2 w-full overflow-hidden">
          {Array.from({ length: weeks }).map((_, weekIndex) => (
            <div key={weekIndex} className="flex flex-col gap-2 flex-1">
              {Array.from({ length: daysPerWeek }).map((_, dayIndex) => {
                const intensity = mockContributions[weekIndex * daysPerWeek + dayIndex];
                return (
                  <motion.div
                    key={dayIndex}
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ 
                      delay: (weekIndex * 0.05) + (dayIndex * 0.01),
                      type: "spring",
                      stiffness: 300
                    }}
                    className={`w-full aspect-square rounded-sm ${getColor(intensity)} hover:scale-125 transition-transform origin-center`}
                  />
                );
              })}
            </div>
          ))}
        </div>
        
        <div className="flex items-center justify-between mt-4 text-xs text-gray-500 font-medium uppercase tracking-wider">
          <span>Less</span>
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-sm bg-card-border/50" />
            <div className="w-3 h-3 rounded-sm bg-primary/20" />
            <div className="w-3 h-3 rounded-sm bg-primary/40" />
            <div className="w-3 h-3 rounded-sm bg-primary/70" />
            <div className="w-3 h-3 rounded-sm bg-primary" />
          </div>
          <span>More</span>
        </div>
      </div>
    </div>
  );
}
