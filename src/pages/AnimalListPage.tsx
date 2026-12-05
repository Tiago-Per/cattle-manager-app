import { useEffect, useState } from "react"

function AnimalListPage() {  
  const [animals, setAnimals] = useState([])

  async function fetchAnimals(){
    const TOKEN_KEY = "cattle-manager.token"
    const url = 'http://localhost:3000/api/v1/animals'

    const token = localStorage.getItem(TOKEN_KEY)

    try {
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Authorization': `${token}`,
          'Content-Type': 'application/json'
        }
      })

      if (!response.ok) {
        throw new Error(`Erro na requisição: ${response.status}`)
      }

      const data = await response.json()
      setAnimals(data)
    } catch (error) {
      console.error('Houve um problema com a requisição:', error)
    }
  }

  useEffect(() => {
    console.log('aqui')
    fetchAnimals()
  }, [])

  return (
    <div className="flex min-h-dvh flex-col bg-[#F7F5F0]">
      <header className="flex flex-col gap-1 px-5 pb-4 pt-7">
        <h1 className="font-display text-[30px] font-bold tracking-tight text-[#1C1B18]">
          Rebanho
        </h1>
        <p className="text-[15px] text-[#5C5A52]">56 animais ativos</p>
      </header>

      <div className="px-5 pb-3.5">
        <label htmlFor="search" className="sr-only">
          Buscar por brinco
        </label>
        <input
          id="search"
          type="search"
          placeholder="Buscar brinco…"
          className="h-13 w-full rounded-xl border-[1.5px] border-[#D9D5CA] bg-white px-4 text-[17px] text-[#1C1B18] outline-none focus:border-[#2D5A3D]"
        />
      </div>

      {/* Filtros — o botão ativo é o que tem fundo verde.
          Troque as classes conforme o filtro selecionado no estado. */}
      <div className="flex gap-2 px-5 pb-4">
        <button
          type="button"
          className="h-11 rounded-full bg-[#2D5A3D] px-[18px] text-[15px] font-semibold text-[#F7F5F0]"
        >
          Todos
        </button>
        <button
          type="button"
          className="h-11 rounded-full border-[1.5px] border-[#D9D5CA] bg-white px-[18px] text-[15px] font-medium text-[#1C1B18]"
        >
          Vacas
        </button>
        <button
          type="button"
          className="h-11 rounded-full border-[1.5px] border-[#D9D5CA] bg-white px-[18px] text-[15px] font-medium text-[#1C1B18]"
        >
          Bezerros
        </button>
      </div>

      {/* Estado de carregamento — renderize no lugar da lista */}
      <p className="px-5 py-8 text-[16px] text-[#5C5A52]">Carregando…</p>

      {/* Estado de erro */}
      <p role="alert" className="px-5 py-8 text-[16px] text-[#A3302C]">
        Não foi possível carregar o rebanho.
      </p>

      {/* Lista vazia */}
      <div className="flex flex-col items-center gap-2 px-5 py-16 text-center">
        <p className="text-[17px] font-semibold text-[#1C1B18]">
          Nenhum animal cadastrado
        </p>
        <p className="text-[15px] text-[#5C5A52]">
          Comece registrando o primeiro animal do rebanho.
        </p>
      </div>

      {/* A lista — o <li> abaixo é o molde para o .map() */}
      <ul className="flex flex-grow list-none flex-col gap-2.5 px-5">
        <li className="rounded-2xl border-[1.5px] border-[#E2DED3] bg-white">
          <a
            href="#"
            className="flex items-center justify-between gap-3 p-4 no-underline"
          >
            <span className="flex flex-col gap-[3px]">
              <span className="font-display text-[26px] font-bold text-[#1C1B18]">
                BR-042
              </span>
              <span className="text-[15px] text-[#5C5A52]">Vaca · 4 anos</span>
            </span>

            {/* Badge verde: situação registrada pelo produtor */}
            <span className="rounded-lg bg-[#E8F0E8] px-3 py-[7px] text-[14px] font-semibold text-[#234A30]">
              Prenha
            </span>
          </a>
        </li>

        <li className="rounded-2xl border-[1.5px] border-[#E2DED3] bg-white">
          <a
            href="#"
            className="flex items-center justify-between gap-3 p-4 no-underline"
          >
            <span className="flex flex-col gap-[3px]">
              <span className="font-display text-[26px] font-bold text-[#1C1B18]">
                BR-013
              </span>
              <span className="text-[15px] text-[#5C5A52]">Vaca · 6 anos</span>
            </span>

            {/* Badge âmbar: data estimada pelo sistema — o "~" é intencional */}
            <span className="rounded-lg bg-[#F5E9D5] px-3 py-[7px] text-[14px] font-semibold text-[#7A4E10]">
              Cio ~22/09
            </span>
          </a>
        </li>

        <li className="rounded-2xl border-[1.5px] border-[#E2DED3] bg-white">
          <a
            href="#"
            className="flex items-center justify-between gap-3 p-4 no-underline"
          >
            <span className="flex flex-col gap-[3px]">
              <span className="font-display text-[26px] font-bold text-[#1C1B18]">
                BR-207
              </span>
              <span className="text-[15px] text-[#5C5A52]">
                Bezerro · 3 meses
              </span>
            </span>
          </a>
        </li>
      </ul>

      <div className="border-t-[1.5px] border-[#E2DED3] px-5 pb-7 pt-4">
        <a
          href="#"
          className="flex h-14 items-center justify-center gap-2.5 rounded-xl bg-[#2D5A3D] text-[18px] font-semibold text-[#F7F5F0] no-underline"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M12 5v14M5 12h14" />
          </svg>
          Novo animal
        </a>
      </div>
    </div>
  )
}

export default AnimalListPage