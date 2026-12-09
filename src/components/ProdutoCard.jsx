import { Link } from 'react-router-dom'
import { formatarPreco, trocarImagemQuebrada } from '../utils/helpers'

export default function ProdutoCard({ produto, onExcluir }) {
  const esgotado = produto.estoque === 0

  return (
    <article className="flex flex-col overflow-hidden rounded-lg bg-white shadow">
      <div className="relative">
        <img
          src={produto.imagem}
          alt={produto.nome}
          onError={trocarImagemQuebrada}
          className="h-48 w-full object-cover"
        />
        {esgotado && (
          <span className="absolute left-2 top-2 rounded bg-red-600 px-2 py-1 text-xs font-bold text-white">
            Esgotado
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <h2 className="font-semibold">{produto.nome}</h2>
        <p className="text-lg font-bold text-blue-700">{formatarPreco(produto.preco)}</p>
        <div className="mt-auto flex gap-2">
          <Link
            to={`/produto/${produto.id}`}
            className="flex-1 rounded bg-blue-600 px-3 py-2 text-center text-sm font-semibold text-white hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2"
          >
            Ver detalhes
          </Link>
          <button
            type="button"
            onClick={() => onExcluir(produto)}
            aria-label={`Excluir ${produto.nome}`}
            className="rounded border border-red-600 px-3 py-2 text-sm font-semibold text-red-600 hover:bg-red-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-400 focus-visible:ring-offset-2"
          >
            Excluir
          </button>
        </div>
      </div>
    </article>
  )
}