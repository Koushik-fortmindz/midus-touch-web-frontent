import type { ReactNode } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import type { AuthUser } from '../types/auth'

type RequireAuthProps = {
  user: AuthUser | null
  children: ReactNode
}

export default function RequireAuth({ user, children }: RequireAuthProps) {
  const location = useLocation()

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />
  }

  return children
}
