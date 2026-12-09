import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ProdutoForm from '../components/ProdutoForm'
import { criarProduto } from '../services/api'

export default function Cadastro() {
  const navigate = useNavigate()
  const [enviando, setEnviando] = useState(false)
  const [erroEnvio, setErroEnvio] = useState(null)

  async function handleSubmit(produto) {
    setEnviando(true)
    setErroEnvio(null)
    try {
      await criarProduto(produto)
      navigate('/')
    } catch {
      setErroEnvio('Não foi possível salvar o produto. Verifique se a API está rodando e tente novamente.')
      setEnviando(false)
    }
  }

  return (
    <section className="mx-auto max-w-xl">
      <h1 className="mb-4 text-2xl font-bold">Novo produto</h1>
      <div className="rounded-lg bg-white p-4 shadow">
        <ProdutoForm onSubmit={handleSubmit} enviando={enviando} erroEnvio={erroEnvio} />
      </div>
    </section>
  )
}