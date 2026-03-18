import type { ReactNode } from 'react'
import { Navigate, useLocation } from 'react-router-dom'

type Role = 'admin' | 'customer'

type ProtectedRouteProps = {
  userRole: Role | null
  allowedRoles: Role[]
  children: ReactNode
}

export default function ProtectedRoute({
  userRole,
  allowedRoles,
  children,
}: ProtectedRouteProps) {
  const location = useLocation()

  if (!userRole) {
    return (
      <Navigate
        to="/"
        replace
        state={{ from: location.pathname, message: 'Please choose a role to continue.' }}
      />
    )
  }

  if (!allowedRoles.includes(userRole)) {
    return <Navigate to="/unauthorized" replace state={{ from: location.pathname }} />
  }

  return children
}
