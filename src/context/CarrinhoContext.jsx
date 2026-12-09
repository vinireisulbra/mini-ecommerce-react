import { createContext, useState } from 'react'

export const CarrinhoContext = createContext(null)

const mesmoId = (a, b) => String(a) === String(b)

export function CarrinhoProvider({ children }) {
  const [itens, setItens] = useState([])

  function adicionar(produto) {
    if (produto.estoque <= 0) return
    setItens((atuais) => {
      const existente = atuais.find((i) => mesmoId(i.id, produto.id))
      if (!existente) {
        return [...atuais, { ...produto, quantidade: 1 }]
      }
      if (existente.quantidade >= produto.estoque) return atuais
      return atuais.map((i) =>
        mesmoId(i.id, produto.id)
          ? { ...i, estoque: produto.estoque, quantidade: i.quantidade + 1 }
          : i
      )
    })
  }

  function aumentar(id) {
    setItens((atuais) =>
      atuais.map((i) =>
        mesmoId(i.id, id) && i.quantidade < i.estoque
          ? { ...i, quantidade: i.quantidade + 1 }
          : i
      )
    )
  }

  function diminuir(id) {
    setItens((atuais) =>
      atuais.map((i) =>
        mesmoId(i.id, id) && i.quantidade > 1
          ? { ...i, quantidade: i.quantidade - 1 }
          : i
      )
    )
  }

  function remover(id) {
    setItens((atuais) => atuais.filter((i) => !mesmoId(i.id, id)))
  }

  function limpar() {
    setItens([])
  }

  function quantidadeDe(id) {
    const item = itens.find((i) => mesmoId(i.id, id))
    return item ? item.quantidade : 0
  }

  const totalItens = itens.reduce((soma, i) => soma + i.quantidade, 0)
  const totalGeral = itens.reduce((soma, i) => soma + i.preco * i.quantidade, 0)

  return (
    <CarrinhoContext.Provider
      value={{ itens, adicionar, aumentar, diminuir, remover, limpar, quantidadeDe, totalItens, totalGeral }}
    >
      {children}
    </CarrinhoContext.Provider>
  )
}