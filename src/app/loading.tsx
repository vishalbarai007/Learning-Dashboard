export default function Loading() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 auto-rows-[14rem]">
      {/* Hero Tile Skeleton (Takes 2 columns on desktop) */}
      <div className="col-span-1 md:col-span-2 xl:col-span-2 rounded-3xl bg-card-border/20 animate-pulse border border-card-border/50 h-full w-full" />
      
      {/* Course Tile Skeletons */}
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="rounded-3xl bg-card-border/20 animate-pulse border border-card-border/50 h-full w-full flex flex-col p-6 justify-between">
          <div className="w-12 h-12 bg-card-border/40 rounded-2xl" />
          <div className="space-y-3">
            <div className="h-6 w-3/4 bg-card-border/40 rounded-md" />
            <div className="h-2 w-full bg-card-border/40 rounded-full mt-6" />
          </div>
        </div>
      ))}

      {/* Activity Tile Skeleton */}
      <div className="col-span-1 md:col-span-2 xl:col-span-2 rounded-3xl bg-card-border/20 animate-pulse border border-card-border/50 h-full w-full" />
    </div>
  );
}
