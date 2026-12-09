import { Link, Outlet } from 'react-router-dom'
import useCarrinho from '../hooks/useCarrinho'

const classeLink =
  'rounded px-2 py-1 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-white'

export default function Layout() {
  const { totalItens } = useCarrinho()

  return (
    <div className="min-h-screen bg-gray-100 text-gray-900">
      <header className="bg-blue-700 text-white shadow">
        <nav
          aria-label="Principal"
          className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 p-4"
        >
          <Link to="/" className={`text-xl font-bold ${classeLink}`}>
            Mini Loja
          </Link>
          <div className="flex flex-wrap items-center gap-2 sm:gap-4">
            <Link to="/" className={classeLink}>Home</Link>
            <Link to="/carrinho" className={classeLink}>Carrinho ({totalItens})</Link>
            <Link to="/cadastro" className={classeLink}>Novo produto</Link>
          </div>
        </nav>
      </header>
      <main className="mx-auto max-w-6xl p-4">
        <Outlet />
      </main>
    </div>
  )
}