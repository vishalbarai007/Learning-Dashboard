"use client";

import { motion, Variants } from "framer-motion";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface BentoGridProps {
  children: ReactNode;
  className?: string;
}

export function BentoGrid({ children, className }: BentoGridProps) {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className={cn(
        "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 auto-rows-[14rem]",
        className
      )}
    >
      {children}
    </motion.div>
  );
}

export function BentoTile({ 
  children, 
  className,
  delay = 0
}: { 
  children: ReactNode; 
  className?: string;
  delay?: number;
}) {
  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
  };

  return (
    <motion.div
      variants={itemVariants}
      whileHover={{ 
        scale: 1.02, 
        transition: { type: "spring", stiffness: 300, damping: 20 }
      }}
      className={cn(
        "relative rounded-3xl bg-card border border-card-border overflow-hidden",
        "shadow-lg hover:shadow-primary-glow/20 hover:border-primary/30 transition-shadow duration-300",
        className
      )}
    >
      {children}
    </motion.div>
  );
}
