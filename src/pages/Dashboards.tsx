type DashboardProps = {
  roleLabel: string
  accentClass: string
}

function DashboardCard({ roleLabel, accentClass }: DashboardProps) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
      <p className={`mb-3 text-sm font-semibold uppercase tracking-[0.16em] ${accentClass}`}>
        Protected Route
      </p>
      <h1 className="mb-2 text-3xl font-bold text-slate-900">{roleLabel} Dashboard</h1>
      <p className="text-slate-600">
        You can view this page only when your active role matches <span className="font-semibold">{roleLabel.toLowerCase()}</span>.
      </p>
    </section>
  )
}

export function AdminDashboard() {
  return <DashboardCard roleLabel="Admin" accentClass="text-rose-700" />
}

export function CustomerDashboard() {
  return <DashboardCard roleLabel="Customer" accentClass="text-emerald-700" />
}
