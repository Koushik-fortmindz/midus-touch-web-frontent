import type { FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import type { UserType } from '../types/auth'

export default function Signup() {
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [usertype, setUsertype] = useState<UserType>('customer')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!username.trim()) return
    navigate('/login', { replace: true })
  }

  return (
    <section className="mx-auto w-full max-w-xl rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-slate-700">Authentication</p>
      <h1 className="mb-5 text-3xl font-bold text-slate-900">Signup</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="signup-username" className="mb-1 block text-sm font-semibold text-slate-700">
            Username
          </label>
          <input
            id="signup-username"
            type="text"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            placeholder="Create username"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none ring-0 focus:border-slate-500"
            required
          />
        </div>

        <div>
          <label htmlFor="signup-usertype" className="mb-1 block text-sm font-semibold text-slate-700">
            Preferred User Type
          </label>
          <select
            id="signup-usertype"
            value={usertype}
            onChange={(event) => setUsertype(event.target.value as UserType)}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none ring-0 focus:border-slate-500"
          >
            <option value="customer">Customer</option>
            <option value="admin">Admin</option>
          </select>
        </div>

        <button type="submit" className="w-full rounded-lg bg-slate-900 px-4 py-2 font-semibold text-white">
          Create Account
        </button>
      </form>

      <p className="mt-5 text-sm text-slate-600">
        Already have an account?{' '}
        <Link to="/login" className="font-semibold text-slate-900 underline decoration-slate-400">
          Login
        </Link>
      </p>
    </section>
  )
}
