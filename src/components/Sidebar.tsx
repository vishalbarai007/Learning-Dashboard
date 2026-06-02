"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { LayoutDashboard, Home, BarChart2, Settings, LogOut, GraduationCap, Menu } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { id: "home", label: "Home", icon: Home, href: "/" },
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard, href: "/dashboard" },
  { id: "stats", label: "Stats", icon: BarChart2, href: "/stats" },
  // { id: "settings", label: "Settings", icon: Settings, href: "/settings" },
];

export function Sidebar() {
  const pathname = usePathname();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const toggleMobileSidebar = () => setIsMobileOpen(!isMobileOpen);

  return (
    <>
      {/* Mobile Hamburger Menu Trigger */}
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <button
          onClick={toggleMobileSidebar}
          className="p-2 rounded-md bg-card border border-card-border text-foreground hover:bg-card-hover"
        >
          <Menu className="w-6 h-6" />
        </button>
      </div>

      {/* Backdrop for mobile */}
      {isMobileOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm"
          onClick={toggleMobileSidebar}
        />
      )}

      <motion.aside
        initial={false}
        animate={{ 
          x: isMobileOpen ? 0 : -240, // For mobile, move in/out
        }}
        className={cn(
          "fixed top-0 left-0 h-screen z-50 flex flex-col bg-[#050505] border-r border-card-border py-8 w-60",
          // On large screens we want x:0 and no transition to mobile x
          "lg:translate-x-0 transition-transform duration-300",
          !isMobileOpen && "max-lg:-translate-x-full"
        )}
      >
        <div className="flex items-center px-6 mb-12 gap-3">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center shrink-0">
            <GraduationCap className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-lg tracking-tight whitespace-nowrap">
            Nexus Edu
          </span>
        </div>

        <nav className="flex-1 px-4 space-y-2">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            
            return (
              <Link
                key={item.id}
                href={item.href}
                onClick={() => {
                  if (window.innerWidth < 1024) setIsMobileOpen(false);
                }}
                className="relative flex items-center w-full px-3 py-3 rounded-xl transition-colors text-left"
              >
                {isActive && (
                  <motion.div
                    layoutId="active-nav-bg"
                    className="absolute inset-0 bg-card-border rounded-xl"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                
                <div className="relative z-10 flex items-center gap-4 w-full">
                  <item.icon 
                    className={cn(
                      "w-5 h-5 shrink-0 transition-colors",
                      isActive ? "text-primary" : "text-gray-400"
                    )} 
                  />
                  <span
                    className={cn(
                      "font-medium whitespace-nowrap transition-colors",
                      isActive ? "text-foreground" : "text-gray-400 hover:text-gray-200"
                    )}
                  >
                    {item.label}
                  </span>
                </div>
              </Link>
            );
          })}
        </nav>

        <div className="px-4 mt-auto">
          <button className="flex items-center w-full px-3 py-3 gap-4 rounded-xl hover:bg-card-border/50 transition-colors text-gray-400 hover:text-gray-200">
            <LogOut className="w-5 h-5 shrink-0" />
            <span className="font-medium whitespace-nowrap">Log Out</span>
          </button>
        </div>
      </motion.aside>
    </>
  );
}
