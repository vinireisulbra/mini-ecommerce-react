import { Link } from 'react-router-dom'
import useCarrinho from '../hooks/useCarrinho'
import { formatarPreco, trocarImagemQuebrada } from '../utils/helpers'

const botaoQuantidade =
  'h-8 w-8 rounded border border-gray-300 font-bold hover:bg-gray-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 disabled:cursor-not-allowed disabled:opacity-40'

export default function Carrinho() {
  const { itens, aumentar, diminuir, remover, limpar, totalGeral } = useCarrinho()

  if (itens.length === 0) {
    return (
      <div className="py-10 text-center">
        <p className="mb-4 text-gray-600">Seu carrinho está vazio.</p>
        <Link to="/" className="text-blue-700 underline">Ver produtos</Link>
      </div>
    )
  }

  return (
    <section>
      <h1 className="mb-4 text-2xl font-bold">Carrinho</h1>
      <ul className="space-y-4">
        {itens.map((item) => {
          const noLimite = item.quantidade >= item.estoque
          return (
            <li
              key={item.id}
              className="flex flex-col gap-3 rounded-lg bg-white p-4 shadow sm:flex-row sm:items-center"
            >
              <img
                src={item.imagem}
                alt={item.nome}
                onError={trocarImagemQuebrada}
                className="h-24 w-full rounded object-cover sm:w-32"
              />
              <div className="flex-1">
                <h2 className="font-semibold">{item.nome}</h2>
                <p className="text-sm text-gray-600">Preço unitário: {formatarPreco(item.preco)}</p>
                <p className="text-sm text-gray-600">Estoque máximo: {item.estoque}</p>
                <p className="font-bold text-blue-700">
                  Subtotal: {formatarPreco(item.preco * item.quantidade)}
                </p>
                {noLimite && (
                  <p role="alert" className="mt-1 text-sm font-medium text-red-700">
                    Estoque máximo atingido.
                  </p>
                )}
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => diminuir(item.id)}
                  disabled={item.quantidade <= 1}
                  aria-label={`Diminuir quantidade de ${item.nome}`}
                  className={botaoQuantidade}
                >
                  -
                </button>
                <span aria-live="polite" className="w-8 text-center">{item.quantidade}</span>
                <button
                  type="button"
                  onClick={() => aumentar(item.id)}
                  disabled={noLimite}
                  aria-label={`Aumentar quantidade de ${item.nome}`}
                  className={botaoQuantidade}
                >
                  +
                </button>
                <button
                  type="button"
                  onClick={() => remover(item.id)}
                  aria-label={`Remover ${item.nome} do carrinho`}
                  className="ml-2 rounded border border-red-600 px-3 py-1 text-sm font-semibold text-red-600 hover:bg-red-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
                >
                  Remover
                </button>
              </div>
            </li>
          )
        })}
      </ul>
      <div className="mt-6 flex flex-col items-start justify-between gap-3 rounded-lg bg-white p-4 shadow sm:flex-row sm:items-center">
        <p className="text-xl font-bold">Total: {formatarPreco(totalGeral)}</p>
        <button
          type="button"
          onClick={limpar}
          className="rounded border border-gray-400 px-4 py-2 font-semibold hover:bg-gray-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
        >
          Limpar carrinho
        </button>
      </div>
    </section>
  )
}