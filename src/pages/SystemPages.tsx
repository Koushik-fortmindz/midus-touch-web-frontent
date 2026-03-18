import { Link, useLocation } from 'react-router-dom'

export function Unauthorized() {
  const location = useLocation()
  const from = (location.state as { from?: string } | null)?.from

  return (
    <section className="rounded-2xl border border-rose-200 bg-rose-50 p-8 shadow-sm">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-rose-700">Access Denied</p>
      <h1 className="mb-3 text-3xl font-bold text-rose-900">Unauthorized</h1>
      <p className="text-rose-800">
        {from ? `You do not have permission to open ${from}.` : 'You do not have permission to access this page.'}
      </p>
      <Link to="/" className="mt-5 inline-block rounded-lg bg-rose-700 px-4 py-2 font-medium text-white">
        Back to Landing
      </Link>
    </section>
  )
}

export function NotFound() {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
      <h1 className="mb-2 text-3xl font-bold text-slate-900">404</h1>
      <p className="mb-5 text-slate-600">Page not found.</p>
      <Link to="/" className="rounded-lg bg-slate-900 px-4 py-2 font-medium text-white">
        Go home
      </Link>
    </section>
  )
}
