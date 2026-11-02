import { useState, type SubmitEvent } from "react"
import { useNavigate } from "react-router"
import { useAuth } from "../contexts/AuthContext"

function LoginPage() {
  const navigate = useNavigate()
  const { login } = useAuth()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()

    setError("")
    setIsSubmitting(true)

    try {
      const response = await fetch("http://localhost:3000/api/v1/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user: { email, password } }),
      })

      if (!response.ok) {
        throw new Error("E-mail ou senha incorretos.")
      }

      const token = response.headers.get("Authorization")

      if (!token) {
        throw new Error("Não foi possível entrar. Tente de novo.")
      }

      login(token)
      navigate("/")
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro inesperado")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="flex min-h-dvh flex-col justify-between bg-[#F7F5F0] px-6">
      <header className="flex flex-col gap-2 pt-28">
        <h1 className="font-display text-[40px] font-bold leading-[1.05] tracking-tight text-[#1C1B18]">
          Cattle
          <br />
          Manager
        </h1>
        <p className="text-[17px] leading-relaxed text-[#5C5A52]">
          O caderno do rebanho, no celular.
        </p>
      </header>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4 pb-10">
        <div className="flex flex-col gap-2">
          <label
            htmlFor="email"
            className="text-[15px] font-semibold text-[#1C1B18]"
          >
            E-mail
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            autoComplete="email"
            placeholder="voce@exemplo.com"
            className="h-14 rounded-xl border-[1.5px] border-[#D9D5CA] bg-white px-4 text-[17px] text-[#1C1B18] outline-none focus:border-[#2D5A3D]"
            required
          />
        </div>

        <div className="flex flex-col gap-2">
          <label
            htmlFor="senha"
            className="text-[15px] font-semibold text-[#1C1B18]"
          >
            Senha
          </label>
          <input
            id="senha"
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            autoComplete="current-password"
            placeholder="••••••••"
            className="h-14 rounded-xl border-[1.5px] border-[#D9D5CA] bg-white px-4 text-[17px] text-[#1C1B18] outline-none focus:border-[#2D5A3D]"
            required
          />
        </div>

        {
          error && 
          <p role="alert" className="min-h-[22px] text-[15px] text-[#A3302C]">
            {error}
          </p>
        }

        <button
          type="submit"
          className="flex h-14 items-center justify-center rounded-xl bg-[#2D5A3D] text-[18px] font-semibold text-[#F7F5F0] disabled:opacity-60"
          disabled={isSubmitting}
        >
          Entrar
        </button>

        <button
          type="button"
          className="flex h-13 items-center justify-center text-[16px] font-medium text-[#2D5A3D]"          
        >
          Criar conta
        </button>
      </form>
    </div>
  )
}

export default LoginPage