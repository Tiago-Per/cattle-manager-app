import { createContext, useCallback, useContext, useMemo, useState } from "react"
import type { ReactNode } from "react"

const TOKEN_KEY = "cattle-manager.token"

type AuthContextValue = {
  token: string | null
  isAuthenticated: boolean
  login: (token: string) => void
  logout: () => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  // A função dentro do useState é o "lazy initializer": ela roda só na
  // primeira renderização, não a cada re-render. Sem ela, o localStorage
  // seria lido toda vez que o componente renderizasse.
  const [token, setToken] = useState<string | null>(() =>
    localStorage.getItem(TOKEN_KEY),
  )

  const login = useCallback((newToken: string) => {
    localStorage.setItem(TOKEN_KEY, newToken)
    setToken(newToken)
  }, [])

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY)
    setToken(null)
  }, [])

  // Sem o useMemo, este objeto seria recriado a cada renderização do
  // provider, e todo componente que consome o contexto re-renderizaria
  // junto — mesmo sem o token ter mudado.
  const value = useMemo<AuthContextValue>(
    () => ({ token, isAuthenticated: token !== null, login, logout }),
    [token, login, logout],
  )

  return <AuthContext value={value}>{children}</AuthContext>
}

export function useAuth() {
  const context = useContext(AuthContext)

  if (context === null) {
    throw new Error("useAuth precisa estar dentro de um AuthProvider")
  }

  return context
}
