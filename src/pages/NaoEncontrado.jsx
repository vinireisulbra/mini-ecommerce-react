import { Link } from 'react-router-dom'

export default function NaoEncontrado() {
  return (
    <div className="py-10 text-center">
      <h1 className="mb-2 text-3xl font-bold">404</h1>
      <p className="mb-4">Página não encontrada.</p>
      <Link to="/" className="text-blue-700 underline">
        Voltar para a Home
      </Link>
    </div>
  )
}