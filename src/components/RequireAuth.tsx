import { Navigate } from "react-router"
import type { ReactNode } from "react"
import { useAuth } from "../contexts/AuthContext"

export function RequireAuth({ children }: { children: ReactNode }) {
  const { isAuthenticated } = useAuth()

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  return children
}