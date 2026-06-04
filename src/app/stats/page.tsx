import { supabase } from "@/lib/supabase";
import { Course } from "@/lib/types";
import { StatsClient } from "@/components/Stats/StatsClient";

export const revalidate = 0; // Disable static rendering cache to retrieve live stats

export default async function StatsPage() {
  let courses: Course[] = [];
  let error = null;

  try {
    const { data, error: dbError } = await supabase
      .from('courses')
      .select('*')
      .order('created_at', { ascending: true });

    if (dbError) {
      console.error("Supabase Error on Stats Page:", dbError);
      error = "Failed to fetch database statistics.";
    } else {
      courses = (data as Course[]) || [];
    }
  } catch (err) {
    console.error("Fetch Error on Stats Page:", err);
    error = "An unexpected error occurred.";
  }

  // Calculate dynamic stats from courses
  const totalCourses = courses.length;
  const completedCourses = courses.filter(c => c.progress === 100).length;
  
  const totalProgressSum = courses.reduce((acc, c) => acc + c.progress, 0);
  const avgProgress = totalCourses > 0 ? Math.round(totalProgressSum / totalCourses) : 0;
  
  // Estimate dynamic hours (e.g. 1.2 hours per 10% progress of course progress)
  const totalHours = Math.round(totalProgressSum * 0.12);

  return (
    <div className="w-full">
      {error && (
        <div className="p-4 mx-auto max-w-7xl mt-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
          {error}
        </div>
      )}
      <StatsClient 
        courses={courses}
        totalCourses={totalCourses}
        completedCourses={completedCourses}
        avgProgress={avgProgress}
        totalHours={totalHours}
      />
    </div>
  );
}
