import { useEffect, useState } from 'react'
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import RequireAuth from './components/RequireAuth'
import About from './pages/About'
import Landing from './pages/Landing'
import Login from './pages/Login'
import Profile from './pages/Profile'
import Signup from './pages/Signup'
import { NotFound } from './pages/SystemPages'
import type { AuthUser } from './types/auth'

const STORAGE_KEY = 'auth_user'

function navLinkClass({ isActive }: { isActive: boolean }) {
  return isActive
    ? 'rounded-lg px-3 py-2 text-sm font-semibold tracking-wide text-amber-600'
    : 'rounded-lg px-3 py-2 text-sm font-semibold tracking-wide text-slate-800 hover:text-amber-600'
}

export default function App() {
  const location = useLocation()
  const [user, setUser] = useState<AuthUser | null>(null)
  const isHomePage = location.pathname === '/'

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (!saved) return

    try {
      const parsed = JSON.parse(saved) as AuthUser
      if (parsed.username && parsed.usertype && parsed.token) {
        setUser(parsed)
      }
    } catch {
      localStorage.removeItem(STORAGE_KEY)
    }
  }, [])

  function handleLogin(nextUser: AuthUser) {
    setUser(nextUser)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nextUser))
  }

  function handleLogout() {
    setUser(null)
    localStorage.removeItem(STORAGE_KEY)
  }

  return (
    <div className="min-h-screen bg-[#efefef] text-slate-900">
      {!isHomePage ? (
        <header className="border-b border-black/5 bg-white/95 shadow-sm backdrop-blur">
          <div className="mx-auto flex w-full max-w-[1380px] flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-10">
            <div className="flex items-center gap-5">
              <Link
                to="/"
                className="grid h-14 w-14 place-items-center rounded-full border border-amber-200 bg-gradient-to-br from-white to-amber-50 text-lg font-black italic text-[#3f3320]"
              >
                MO
              </Link>
              <span className="hidden text-slate-300 sm:inline">|</span>
              <nav className="flex items-center gap-1 sm:gap-3">
                <NavLink to="/" end className={navLinkClass}>
                  HOME
                </NavLink>
                <NavLink to="/about" className={navLinkClass}>
                  ABOUT
                </NavLink>
                <NavLink to="/profile" className={navLinkClass}>
                  PROFILE
                </NavLink>
              </nav>
            </div>

            <div className="flex items-center gap-3">
              <Link
                to="/signup"
                className="rounded-2xl bg-[#c69407] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#ad8309]"
              >
                Upgrade Now
              </Link>
              {user ? (
                <button
                  onClick={handleLogout}
                  className="rounded-2xl bg-[#efe4c8] px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-[#e5d9bc]"
                >
                  Logout
                </button>
              ) : (
                <Link
                  to="/login"
                  className="rounded-2xl bg-[#efe4c8] px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-[#e5d9bc]"
                >
                  Login
                </Link>
              )}
            </div>
          </div>
        </header>
      ) : null}

      <main className={`mx-auto w-full ${isHomePage ? 'max-w-[1680px] px-6 py-14 md:px-12' : 'max-w-[1380px] px-4 py-10 sm:px-6 lg:px-10'}`}>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/about" element={<About />} />
          <Route path="/login" element={<Login onLogin={handleLogin} />} />
          <Route path="/signup" element={<Signup />} />
          <Route
            path="/profile"
            element={
              <RequireAuth user={user}>
                <Profile user={user as AuthUser} onLogout={handleLogout} />
              </RequireAuth>
            }
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  )
}
