import { ArtistBoard } from '@/components/dashboard/artist-board'
import { StatCard } from '@/components/dashboard/primitives'
import { artistAppointments } from '@/lib/mock-data'

export default function ArtistDashboard() {
  const trials = artistAppointments.filter((a) => a.type === 'Trial').length
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <p className="eyebrow text-gold">Friday, 4 December</p>
        <h1 className="text-4xl text-primary md:text-5xl">Today&apos;s chairs, Meera.</h1>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Appointments today" value={artistAppointments.length} />
        <StatCard label="Trials" value={trials} />
        <StatCard label="First call" value={artistAppointments[0]?.time ?? '—'} hint={artistAppointments[0]?.venue} />
      </div>
      <ArtistBoard data={artistAppointments} />
    </div>
  )
}
