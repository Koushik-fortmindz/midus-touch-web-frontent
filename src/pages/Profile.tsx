import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import type { AuthUser } from '../types/auth'

type ProfileProps = {
  user: AuthUser
  onLogout: () => void
}

export default function Profile({ user, onLogout }: ProfileProps) {
  const badgeClass = useMemo(() => {
    return user.usertype === 'admin'
      ? 'border-rose-200 bg-rose-50 text-rose-700'
      : 'border-emerald-200 bg-emerald-50 text-emerald-700'
  }, [user.usertype])

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-indigo-700">Protected Route</p>
      <h1 className="mb-5 text-3xl font-bold text-slate-900">Profile</h1>

      <div className="space-y-3 rounded-xl border border-slate-200 p-5">
        <p className="text-slate-700">
          <span className="font-semibold">Username:</span> {user.username}
        </p>
        <p className="text-slate-700">
          <span className="font-semibold">User Type:</span>{' '}
          <span className={`rounded-md border px-2 py-1 text-sm font-semibold ${badgeClass}`}>
            {user.usertype}
          </span>
        </p>
        <p className="text-slate-700">
          <span className="font-semibold">Token:</span> {user.token}
        </p>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <button
          onClick={onLogout}
          className="rounded-lg bg-slate-900 px-4 py-2 font-semibold text-white"
        >
          Logout
        </button>
        <Link to="/about" className="rounded-lg border border-slate-300 px-4 py-2 font-semibold text-slate-800">
          Go to About
        </Link>
      </div>
    </section>
  )
}
