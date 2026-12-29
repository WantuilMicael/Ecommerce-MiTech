# MiTech

Loja virtual de equipamentos de informática e suporte técnico, feita em React e
TypeScript. O projeto nasceu na faculdade e foi reestruturado com padrões profissionais.

Esta é uma loja de demonstração: os dados são fictícios e nenhum pedido é processado.

## Como executar

Você só precisa do [Docker](https://www.docker.com/). Não é necessário instalar o Node.js.

| Objetivo                                   | Comando                             | Endereço              |
| ------------------------------------------ | ----------------------------------- | --------------------- |
| Site compilado, como em produção           | `docker compose up --build -d web`  | http://localhost:8080 |
| Desenvolvimento com atualização automática | `docker compose up --build dev`     | http://localhost:5173 |
| Parar tudo                                 | `docker compose --profile dev down` |                       |

Se a porta estiver ocupada, defina `WEB_PORT` ou `DEV_PORT` em um arquivo `.env`.
Depois de alterar dependências, recrie o volume com
`docker compose --profile dev down -v` e suba novamente.

## Comandos de qualidade

```sh
docker compose run --rm dev npm run lint
docker compose run --rm dev npm run format:check
docker compose run --rm dev npm test
docker compose run --rm dev npm run build
```

## Estrutura

```
docker/            configuração do nginx
docs/decisoes/     decisões técnicas
public/imagens/    fotos dos produtos
src/
  auth/            conta simulada, login e cadastro
  cart/            regras e estado do carrinho
  checkout/        validação, criação e histórico do pedido simulado
  components/      partes reutilizáveis da interface
  data/            produtos, categorias e textos da empresa
  hooks/           comportamentos reutilizáveis
  quote/           validação do pedido de orçamento
  pages/           uma página por rota
  styles/          variáveis de tema e estilos globais
  types/           tipos compartilhados
  utils/           funções puras (formatação, filtros)
```

Para adicionar um produto, coloque as fotos em `public/imagens/produtos/` e crie um
registro em `src/data/products.ts`.

## Documentação

- [Como contribuir](CONTRIBUTING.md): branches, commits e documentação
- [Histórico de mudanças](CHANGELOG.md)
- [Créditos das imagens](docs/creditos-imagens.md)
- [Decisões técnicas](docs/decisoes/)
