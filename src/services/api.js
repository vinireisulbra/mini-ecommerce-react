const API_URL = 'http://localhost:3001'

async function requisicao(caminho, opcoes) {
  const resposta = await fetch(`${API_URL}${caminho}`, opcoes)
  if (!resposta.ok) {
    const erro = new Error(`Erro ${resposta.status}`)
    erro.status = resposta.status
    throw erro
  }
  return resposta.json()
}

export function buscarProdutos() {
  return requisicao('/produtos')
}

export function buscarProduto(id) {
  return requisicao(`/produtos/${id}`)
}

export function criarProduto(produto) {
  return requisicao('/produtos', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(produto),
  })
}

export function excluirProduto(id) {
  return requisicao(`/produtos/${id}`, { method: 'DELETE' })
}