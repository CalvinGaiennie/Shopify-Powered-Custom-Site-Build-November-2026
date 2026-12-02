const SKELETON_ROW_COUNT = 4;

function SkeletonBar({ className }: { className: string }) {
  return <div className={`animate-pulse rounded-sm bg-white/10 ${className}`} />;
}

export function AdminTableSkeleton() {
  return (
    <div
      className="overflow-x-auto border border-white/15 bg-msb-brown"
      aria-busy="true"
      aria-label="Loading table"
    >
      <div className="border-b border-white/15 bg-white/[0.04] px-3 py-2">
        <div className="flex gap-6">
          <SkeletonBar className="h-3 w-16" />
          <SkeletonBar className="h-3 w-20" />
          <SkeletonBar className="h-3 w-14" />
          <SkeletonBar className="h-3 w-10" />
        </div>
      </div>
      <ul className="divide-y divide-white/10">
        {Array.from({ length: SKELETON_ROW_COUNT }, (_, i) => (
          <li key={i} className="flex items-center gap-6 px-3 py-3">
            <SkeletonBar className="h-4 w-32 bg-white/12" />
            <SkeletonBar className="h-4 w-24 bg-white/8" />
            <SkeletonBar className="h-4 w-12 bg-white/8" />
            <SkeletonBar className="ml-auto h-4 w-14 bg-white/6" />
          </li>
        ))}
      </ul>
    </div>
  );
}