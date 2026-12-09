import { useCallback } from 'react'
import { Link, useParams } from 'react-router-dom'
import useFetch from '../hooks/useFetch'
import useCarrinho from '../hooks/useCarrinho'
import { buscarProduto } from '../services/api'
import { formatarPreco, trocarImagemQuebrada } from '../utils/helpers'

export default function Detalhes() {
  const { id } = useParams()
  const buscar = useCallback(() => buscarProduto(id), [id])
  const { dados: produto, carregando, erro, tentarNovamente } = useFetch(buscar)
  const { adicionar, quantidadeDe } = useCarrinho()

  if (carregando) {
    return (
      <p role="status" className="py-10 text-center text-gray-600">
        Carregando produto...
      </p>
    )
  }

  if (erro && erro.status === 404) {
    return (
      <div className="py-10 text-center">
        <p role="alert" className="mb-4">Produto não encontrado.</p>
        <Link to="/" className="text-blue-700 underline">Voltar para a Home</Link>
      </div>
    )
  }

  if (erro) {
    return (
      <div role="alert" className="py-10 text-center">
        <p className="mb-4 text-red-700">
          Não foi possível carregar o produto. Verifique se a API está rodando.
        </p>
        <button
          type="button"
          onClick={tentarNovamente}
          className="rounded bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2"
        >
          Tentar novamente
        </button>
      </div>
    )
  }

  const esgotado = produto.estoque === 0
  const noLimite = !esgotado && quantidadeDe(produto.id) >= produto.estoque

  return (
    <section>
      <Link to="/" className="mb-4 inline-block text-blue-700 underline">
        Voltar
      </Link>
      <div className="grid gap-6 rounded-lg bg-white p-4 shadow md:grid-cols-2">
        <img
          src={produto.imagem}
          alt={produto.nome}
          onError={trocarImagemQuebrada}
          className="h-64 w-full rounded object-cover md:h-80"
        />
        <div className="flex flex-col gap-3">
          <h1 className="text-2xl font-bold">{produto.nome}</h1>
          <p className="text-gray-700">{produto.descricao}</p>
          <p className="text-2xl font-bold text-blue-700">{formatarPreco(produto.preco)}</p>
          <p>Estoque: {produto.estoque}</p>
          <button
            type="button"
            onClick={() => adicionar(produto)}
            disabled={esgotado || noLimite}
            className="rounded bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:bg-gray-400"
          >
            Adicionar ao carrinho
          </button>
          {esgotado && <p role="alert" className="font-medium text-red-700">Produto esgotado.</p>}
          {noLimite && <p role="alert" className="font-medium text-red-700">Estoque máximo atingido.</p>}
        </div>
      </div>
    </section>
  )
}