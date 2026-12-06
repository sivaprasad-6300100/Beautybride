function Bar({ className }: { className: string }) {
  return <div className={`animate-pulse bg-muted ${className}`} aria-hidden />
}

export default function Loading() {
  return (
    <div className="container-lux py-16 md:py-24" role="status">
      <span className="sr-only">Loading…</span>
      <Bar className="h-4 w-32 rounded-full" />
      <Bar className="mt-6 h-14 w-full max-w-xl rounded-2xl" />
      <Bar className="mt-4 h-5 w-full max-w-md rounded-full" />
      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <Bar key={i} className="aspect-[4/5] w-full rounded-3xl" />
        ))}
      </div>
    </div>
  )
}