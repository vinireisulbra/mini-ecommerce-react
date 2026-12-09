# Mini Loja - E-commerce com React e JSON Server

Avaliação Semestral (AS), formato individual.

## Descrição

Loja virtual simples feita em React. Lista produtos de uma API simulada com JSON Server, mostra os detalhes de cada produto, tem carrinho de compras global (Context API) e permite cadastrar e excluir produtos.

## Tecnologias e versões

- React 19.3.1 e Vite 8.4.2
- react-router-dom 7.18.7
- TailwindCSS 4.3.5
- JSON Server 0.17.4 (versão fixada no package.json)

## Como rodar

1. Clonar o repositório e entrar na pasta
2. `npm install`
3. Em um terminal, iniciar a API: `npm run server` (http://localhost:3001)
4. Em outro terminal, iniciar o site: `npm run dev` (http://localhost:5173)

## Estrutura de pastas

```
src/
├── components/   Layout, ProdutoCard, ProdutoForm
├── context/      CarrinhoContext
├── hooks/        useFetch, useCarrinho
├── pages/        Home, Detalhes, Carrinho, Cadastro, NaoEncontrado
├── services/     api.js (todas as chamadas à API)
└── utils/        helpers.js
```

### Rotas

- `/` Home (lista de produtos)
- `/produto/:id` Detalhes
- `/carrinho` Carrinho
- `/cadastro` Novo produto
- `*` Página 404

Todas usam o componente `Layout`, que mostra o cabeçalho e o `Outlet`.

## Context API

O `CarrinhoContext` guarda a lista de itens (cada item com os dados do produto e a quantidade) e as funções para adicionar, aumentar, diminuir, remover e limpar, além do total de itens e do total geral. O `CarrinhoProvider` envolve o app no `main.jsx`, e as páginas acessam tudo pelo hook `useCarrinho`. Consomem o contexto: Layout (contador no cabeçalho), Home (remove do carrinho ao excluir), Detalhes e Carrinho.

## Consumo da API

O endereço da API fica definido em um lugar só (`API_URL` em `services/api.js`).

- `GET /produtos` lista os produtos
- `GET /produtos/:id` busca um produto
- `POST /produtos` cadastra um produto
- `DELETE /produtos/:id` exclui um produto

O PUT não é usado, porque a edição de produtos não faz parte do escopo individual.

O hook `useFetch` controla `carregando` e `erro` para a Home e os Detalhes. Quando a API falha, aparece uma mensagem com o botão "Tentar novamente". No cadastro, se o envio falhar, a mensagem aparece e os dados digitados são mantidos.

## Funcionalidades

- Listagem com selo "Esgotado" e imagem substituta se a imagem não carregar
- Detalhes do produto, com mensagem de produto não encontrado
- Carrinho com aumentar, diminuir, remover, total e limpar
- Regra de estoque: produto esgotado não pode ser adicionado, e a quantidade no carrinho nunca passa do estoque, com mensagem de "Estoque máximo atingido"
- Cadastro com formulário controlado e validação (nome com 3 ou mais caracteres, descrição obrigatória, preço maior que zero, URL começando com http:// ou https://, estoque inteiro maior ou igual a zero). As mensagens aparecem abaixo dos campos, e o foco vai para o primeiro campo inválido (useRef)
- Exclusão com confirmação, que também remove o item do carrinho
- Estados de carregando, erro e vazio, e página 404
- Acessibilidade: labels nos campos, texto alternativo nas imagens, foco visível e `role="alert"` nas mensagens

Escopo individual: a tela de edição (`/editar/:id`) e a gestão de estoque na edição e na exclusão não foram implementadas. Funcionalidades opcionais: nenhuma. Capturas de tela não foram incluídas.

## Decisões técnicas e dificuldades

Usei o JSON Server 0.17.4 por ser a última versão estável, com ids numéricos, e fixei a versão no package.json. No carrinho, os ids são comparados como texto para funcionar com qualquer versão. As dificuldades foram na configuração: o db.json estava na pasta errada e a API subiu vazia, um arquivo de componente ficou sem o export e deixou a tela em branco, e a tradução automática do Chrome também atrapalhou a página.

## Uso de ferramentas de IA

Usei o Claude (Anthropic) como assistente durante o desenvolvimento: para orientar a estrutura do projeto, gerar uma base do código, explicar os conceitos (hooks, Context API, rotas) e ajudar a depurar erros. Revisei o código e o testei para entender o que cada parte faz.