import { useState } from 'react'
import { Link } from 'react-router-dom'
import useFetch from '../hooks/useFetch'
import useCarrinho from '../hooks/useCarrinho'
import { buscarProdutos, excluirProduto } from '../services/api'
import ProdutoCard from '../components/ProdutoCard'

export default function Home() {
  const { dados: produtos, setDados, carregando, erro, tentarNovamente } = useFetch(buscarProdutos)
  const { remover } = useCarrinho()
  const [erroExclusao, setErroExclusao] = useState(null)

  async function handleExcluir(produto) {
    const confirmou = window.confirm(`Deseja excluir "${produto.nome}"?`)
    if (!confirmou) return

    try {
      await excluirProduto(produto.id)
      setDados((atuais) => atuais.filter((p) => p.id !== produto.id))
      remover(produto.id)
      setErroExclusao(null)
    } catch {
      setErroExclusao('Não foi possível excluir o produto. Tente novamente.')
    }
  }

  if (carregando) {
    return (
      <p role="status" className="py-10 text-center text-gray-600">
        Carregando produtos...
      </p>
    )
  }

  if (erro) {
    return (
      <div role="alert" className="py-10 text-center">
        <p className="mb-4 text-red-700">
          Não foi possível carregar os produtos. Verifique se a API está rodando.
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

  if (produtos.length === 0) {
    return (
      <p className="py-10 text-center text-gray-600">
        Nenhum produto cadastrado.{' '}
        <Link to="/cadastro" className="text-blue-700 underline">
          Cadastre o primeiro
        </Link>
      </p>
    )
  }

  return (
    <section>
      <h1 className="mb-4 text-2xl font-bold">Produtos</h1>
      {erroExclusao && (
        <p role="alert" className="mb-4 rounded bg-red-100 p-3 text-red-700">
          {erroExclusao}
        </p>
      )}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {produtos.map((produto) => (
          <ProdutoCard key={produto.id} produto={produto} onExcluir={handleExcluir} />
        ))}
      </div>
    </section>
  )
}