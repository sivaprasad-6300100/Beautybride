function Bar({ className }: { className: string }) {
  return <div className={`animate-pulse bg-muted ${className}`} aria-hidden />
}

export default function DashboardLoading() {
  return (
    <div className="flex flex-col gap-8 p-6 md:p-10" role="status">
      <span className="sr-only">Loading dashboard…</span>
      <Bar className="h-9 w-64 rounded-xl" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <Bar key={i} className="h-28 rounded-2xl" />
        ))}
      </div>
      <Bar className="h-72 w-full rounded-2xl" />
    </div>
  )
}