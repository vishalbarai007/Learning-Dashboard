import { Suspense } from "react";
import { BentoGrid, BentoTile } from "@/components/Dashboard/BentoGrid";
import { HeroTile } from "@/components/Dashboard/HeroTile";
import { CourseTile } from "@/components/Dashboard/CourseTile";
import { ActivityTile } from "@/components/Dashboard/ActivityTile";
import { supabase } from "@/lib/supabase";
import { Course } from "@/lib/types";

// Revalidate data every 60 seconds (or 0 for entirely dynamic)
export const revalidate = 60;

export default async function DashboardPage() {
  // Fetch courses from Supabase
  let courses: Course[] = [];
  let error = null;

  try {
    const { data, error: dbError } = await supabase
      .from('courses')
      .select('*')
      .order('created_at', { ascending: true });

    if (dbError) {
      console.error("Supabase Error:", dbError);
      error = "Failed to fetch courses.";
    } else {
      courses = data as Course[];
    }
  } catch (err) {
    console.error("Fetch Error:", err);
    error = "An unexpected error occurred.";
  }

  // Fallback mock data if database is not set up yet
  const displayCourses = courses && courses.length > 0 ? courses : [
    { id: "1", title: "Supabase Setup Pending", progress: 0, icon_name: "AlertCircle", created_at: new Date().toISOString() },
    { id: "2", title: "Add Mock Data", progress: 0, icon_name: "Database", created_at: new Date().toISOString() },
  ];

  return (
    <div className="w-full">
      <header className="mb-8 flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Student Dashboard</h1>
          <p className="text-gray-400">Track your progress and activity.</p>
        </div>
      </header>

      {error && (
        <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400">
          {error} (Did you set up the Supabase env vars and table?)
        </div>
      )}

      <BentoGrid>
        {/* Hero Tile (Takes up 2 columns on larger screens) */}
        <BentoTile className="col-span-1 md:col-span-2 xl:col-span-2">
          <HeroTile />
        </BentoTile>

        {/* Dynamic Course Tiles */}
        {displayCourses.map((course, i) => (
          <BentoTile key={course.id} className="col-span-1 md:col-span-1 xl:col-span-1">
            <CourseTile course={course} />
          </BentoTile>
        ))}

        {/* Activity Tile */}
        <BentoTile className="col-span-1 md:col-span-2 xl:col-span-2">
          <ActivityTile />
        </BentoTile>
      </BentoGrid>
    </div>
  );
}
