export function LegalPage({
  title,
  updated,
  children,
}: {
  title: string
  updated: string
  children: React.ReactNode
}) {
  return (
    <section className="container-lux py-16 md:py-24">
      <div className="max-w-3xl">
        <p className="eyebrow text-gold">Legal</p>
        <h1 className="mt-4 text-4xl text-primary md:text-5xl">{title}</h1>
        <p className="mt-2 text-sm text-muted-foreground">Last updated: {updated}</p>
        <div className="mt-10 flex flex-col gap-4 leading-relaxed text-foreground/90 [&_h2]:mt-6 [&_h2]:font-serif [&_h2]:text-2xl [&_h2]:text-primary [&_ul]:list-disc [&_ul]:pl-6 [&_li]:mt-1">
          {children}
        </div>
      </div>
    </section>
  )
}