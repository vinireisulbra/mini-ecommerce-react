import { useState, useRef } from 'react'

const CAMPOS = [
  { name: 'nome', label: 'Nome', type: 'text' },
  { name: 'descricao', label: 'Descrição', type: 'textarea' },
  { name: 'preco', label: 'Preço (R$)', type: 'text', inputMode: 'decimal' },
  { name: 'imagem', label: 'URL da imagem', type: 'text' },
  { name: 'estoque', label: 'Estoque', type: 'text', inputMode: 'numeric' },
]

const VALORES_VAZIOS = { nome: '', descricao: '', preco: '', imagem: '', estoque: '' }

function validar(valores) {
  const erros = {}

  if (valores.nome.trim().length < 3) {
    erros.nome = 'O nome é obrigatório e deve ter pelo menos 3 caracteres.'
  }

  if (!valores.descricao.trim()) {
    erros.descricao = 'A descrição é obrigatória.'
  }

  const preco = Number(valores.preco.replace(',', '.'))
  if (!valores.preco.trim() || Number.isNaN(preco) || preco <= 0) {
    erros.preco = 'Informe um preço válido, maior que zero.'
  }

  const imagem = valores.imagem.trim()
  if (!imagem) {
    erros.imagem = 'A URL da imagem é obrigatória.'
  } else if (!/^https?:\/\//.test(imagem)) {
    erros.imagem = 'A URL deve começar com http:// ou https://.'
  }

  const estoque = Number(valores.estoque)
  if (!valores.estoque.trim() || !Number.isInteger(estoque) || estoque < 0) {
    erros.estoque = 'O estoque deve ser um número inteiro maior ou igual a zero.'
  }

  return erros
}

export default function ProdutoForm({ onSubmit, enviando, erroEnvio }) {
  const [valores, setValores] = useState(VALORES_VAZIOS)
  const [erros, setErros] = useState({})
  const campos = useRef({})

  function handleChange(evento) {
    const { name, value } = evento.target
    setValores((atuais) => ({ ...atuais, [name]: value }))
  }

  function handleSubmit(evento) {
    evento.preventDefault()
    const novosErros = validar(valores)
    setErros(novosErros)

    const primeiroInvalido = CAMPOS.find((campo) => novosErros[campo.name])
    if (primeiroInvalido) {
      campos.current[primeiroInvalido.name].focus()
      return
    }

    onSubmit({
      nome: valores.nome.trim(),
      descricao: valores.descricao.trim(),
      preco: Number(valores.preco.replace(',', '.')),
      imagem: valores.imagem.trim(),
      estoque: Number(valores.estoque),
    })
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {CAMPOS.map(({ name, label, type, inputMode }) => {
        const temErro = Boolean(erros[name])
        const propsCampo = {
          id: name,
          name,
          value: valores[name],
          onChange: handleChange,
          ref: (elemento) => {
            campos.current[name] = elemento
          },
          'aria-invalid': temErro,
          'aria-describedby': temErro ? `${name}-erro` : undefined,
          className: `w-full rounded border px-3 py-2 focus:outline-none focus:ring-2 ${
            temErro ? 'border-red-600 focus:ring-red-400' : 'border-gray-300 focus:ring-blue-500'
          }`,
        }

        return (
          <div key={name}>
            <label htmlFor={name} className="mb-1 block font-medium">
              {label}
            </label>
            {type === 'textarea' ? (
              <textarea rows={3} {...propsCampo} />
            ) : (
              <input type={type} inputMode={inputMode} {...propsCampo} />
            )}
            {temErro && (
              <p id={`${name}-erro`} role="alert" className="mt-1 text-sm text-red-700">
                {erros[name]}
              </p>
            )}
          </div>
        )
      })}

      {erroEnvio && (
        <p role="alert" className="rounded bg-red-100 p-3 text-red-700">
          {erroEnvio}
        </p>
      )}

      <button
        type="submit"
        disabled={enviando}
        className="w-full rounded bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:bg-gray-400"
      >
        {enviando ? 'Salvando...' : 'Cadastrar produto'}
      </button>
    </form>
  )
}