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
      case 0: return "bg-card-border/30 hover:bg-card-border/60";
      case 1: return "bg-primary/20 hover:bg-primary/30";
      case 2: return "bg-primary/45 hover:bg-primary/55";
      case 3: return "bg-primary/70 hover:bg-primary/80";
      case 4: return "bg-primary hover:bg-primary-glow";
      default: return "bg-card-border/30";
    }
  };

  const getDayName = (dayIndex: number) => {
    return ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][dayIndex];
  };

  const getHours = (intensity: number) => {
    if (intensity === 0) return "No activity";
    if (intensity === 1) return "30m learned";
    if (intensity === 2) return "1h 15m learned";
    if (intensity === 3) return "2h 45m learned";
    return "4h+ completed";
  };

  return (
    <div className="h-full w-full p-6 flex flex-col relative z-10 bg-gradient-to-br from-card to-card-hover/20">
      <div className="absolute inset-0 bg-grain z-0 pointer-events-none opacity-40 mix-blend-overlay" />
      
      {/* Header */}
      <div className="relative z-10 flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-primary/10 rounded-xl border border-primary/25">
            <Activity className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white leading-tight">Learning Activity</h3>
            <p className="text-xs text-gray-500">Tracked daily metrics</p>
          </div>
        </div>
        
        {/* Pulsing Sync Status */}
        <div className="flex items-center gap-2 px-2.5 py-1 rounded-full bg-primary/10 border border-primary/20 text-[10px] font-semibold text-primary">
          <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
          Sync Active
        </div>
      </div>

      {/* Grid Container */}
      <div className="relative z-10 flex-1 flex flex-col justify-end space-y-4">
        {/* Contribution Grid */}
        <div className="flex gap-1.5 w-full overflow-hidden justify-between">
          {Array.from({ length: weeks }).map((_, weekIndex) => (
            <div key={weekIndex} className="flex flex-col gap-1.5 flex-1">
              {Array.from({ length: daysPerWeek }).map((_, dayIndex) => {
                const intensity = mockContributions[weekIndex * daysPerWeek + dayIndex];
                return (
                  <div key={dayIndex} className="relative group/tile w-full aspect-square">
                    <motion.div
                      initial={{ opacity: 0, scale: 0.5 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ 
                        delay: (weekIndex * 0.03) + (dayIndex * 0.005),
                        type: "spring",
                        stiffness: 300
                      }}
                      className={`w-full h-full rounded-[3px] ${getColor(intensity)} transition-all duration-150 cursor-pointer border border-background/20`}
                    />
                    
                    {/* Hover Tooltip */}
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover/tile:block z-30 bg-[#141416] border border-card-border text-[10px] text-gray-200 py-1.5 px-2.5 rounded-lg whitespace-nowrap pointer-events-none shadow-xl shadow-black/80">
                      <span className="font-semibold text-primary">{getHours(intensity)}</span>
                      <span className="text-gray-400"> on {getDayName(dayIndex)}, Wk {weekIndex + 1}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
        
        {/* Bottom Legend & Mini Stats */}
        <div className="pt-2 border-t border-card-border/50 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-gray-500 font-medium">
          <div className="flex items-center gap-4">
            <div>
              <span className="text-gray-600 mr-1.5">Avg:</span>
              <span className="text-gray-350 font-bold">1.8 hrs/day</span>
            </div>
            <div>
              <span className="text-gray-600 mr-1.5">Rate:</span>
              <span className="text-gray-350 font-bold">78% active</span>
            </div>
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-2 uppercase tracking-wider text-[10px]">
            <span>Less</span>
            <div className="flex gap-1">
              <div className="w-2.5 h-2.5 rounded-[2px] bg-card-border/30 border border-background/20" />
              <div className="w-2.5 h-2.5 rounded-[2px] bg-primary/20 border border-background/20" />
              <div className="w-2.5 h-2.5 rounded-[2px] bg-primary/45 border border-background/20" />
              <div className="w-2.5 h-2.5 rounded-[2px] bg-primary/70 border border-background/20" />
              <div className="w-2.5 h-2.5 rounded-[2px] bg-primary border border-background/20" />
            </div>
            <span>More</span>
          </div>
        </div>
      </div>
    </div>
  );
}
