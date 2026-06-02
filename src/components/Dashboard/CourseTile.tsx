"use client";

import { useState } from "react";
import * as Icons from "lucide-react";
import { Course } from "@/lib/types";
import { ProgressBar } from "../ui/ProgressBar";
import { Modal } from "../ui/Modal";
import { motion } from "framer-motion";

export function CourseTile({ course }: { course: Course }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // Dynamically get the icon component
  const IconComponent = (Icons as any)[course.icon_name] || Icons.Book;

  return (
    <>
      <div 
        onClick={() => setIsModalOpen(true)}
        className="h-full w-full p-6 flex flex-col justify-between relative z-10 group bg-gradient-to-br from-card to-card-hover/30 cursor-pointer"
      >
        <div className="absolute inset-0 bg-grain z-0 pointer-events-none opacity-50 mix-blend-overlay" />
        
        {/* Decorative Glow that reveals on group hover */}
        <div className="absolute -inset-0.5 bg-gradient-to-br from-primary/30 to-purple-500/30 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm pointer-events-none z-0" />
        <div className="absolute inset-0 bg-card rounded-3xl pointer-events-none z-0 border border-card-border/50 group-hover:border-primary/50 transition-colors duration-300" />

        <div className="relative z-10">
          <div className="w-12 h-12 bg-card-border/50 rounded-2xl flex items-center justify-center mb-6 border border-card-border group-hover:bg-primary/10 transition-colors duration-300">
            <IconComponent className="w-6 h-6 text-gray-300 group-hover:text-primary transition-colors duration-300" />
          </div>
          
          <h3 className="text-xl font-semibold text-white mb-2 line-clamp-2">
            {course.title}
          </h3>
        </div>

        <div className="relative z-10 mt-auto pt-6 space-y-3">
          <div className="flex justify-between items-center text-sm">
            <span className="text-gray-400 font-medium">Progress</span>
            <span className="text-white font-bold">{course.progress}%</span>
          </div>
          <ProgressBar progress={course.progress} />
        </div>
      </div>

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title={`${course.title} Roadmap`}
      >
        <div className="space-y-8 relative">
          {/* Vertical connection line */}
          <div className="absolute left-6 top-6 bottom-6 w-0.5 bg-card-border/50 z-0 hidden sm:block" />

          {course.modules && course.modules.length > 0 ? (
            course.modules.map((module, index) => {
              const isCompleted = module.progress === 100;
              const isStarted = module.progress > 0 && module.progress < 100;
              
              return (
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  key={index} 
                  className="relative z-10 flex flex-col sm:flex-row gap-4 sm:gap-6 items-start sm:items-center"
                >
                  {/* Status Indicator Node */}
                  <div className={`
                    hidden sm:flex shrink-0 w-12 h-12 rounded-full items-center justify-center border-2 
                    ${isCompleted ? 'bg-primary/20 border-primary text-primary' : 
                      isStarted ? 'bg-blue-500/10 border-blue-500/50 text-blue-400' : 
                      'bg-card border-card-border text-gray-500'}
                  `}>
                    {isCompleted ? <Icons.Check className="w-5 h-5" /> : 
                     isStarted ? <Icons.Play className="w-5 h-5 ml-1" /> : 
                     <Icons.Lock className="w-4 h-4" />}
                  </div>

                  {/* Module Content Card */}
                  <div className="flex-1 w-full bg-card-hover/50 border border-card-border/50 rounded-2xl p-5 hover:border-primary/30 transition-colors">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <span className="text-xs font-bold uppercase tracking-wider text-primary mb-1 block">Module {index + 1}</span>
                        <h4 className="text-lg font-semibold text-white">{module.title}</h4>
                      </div>
                      <span className="text-sm font-bold text-gray-300 bg-card-border/50 px-3 py-1 rounded-full">
                        {module.progress}%
                      </span>
                    </div>
                    <ProgressBar progress={module.progress} />
                  </div>
                </motion.div>
              );
            })
          ) : (
            <div className="text-center py-12 text-gray-400 bg-card-hover/30 rounded-2xl border border-card-border border-dashed">
              <Icons.Map className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>No roadmap data available for this course yet.</p>
              <p className="text-sm mt-2 opacity-70">Make sure you ran the SQL script to add the modules!</p>
            </div>
          )}
        </div>
      </Modal>
    </>
  );
}
