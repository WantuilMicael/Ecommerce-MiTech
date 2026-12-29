# Como contribuir

## Branches

| Branch      | Uso                                          |
| ----------- | -------------------------------------------- |
| `main`      | Produção. Recebe apenas o que foi homologado |
| `developer` | Homologação. Recebe as branches de mudança   |

Cada mudança tem a sua própria branch, criada a partir de `developer`:

| Prefixo    | Quando usar                                | Exemplo               |
| ---------- | ------------------------------------------ | --------------------- |
| `feature/` | Funcionalidade nova                        | `feature/carrinho`    |
| `fix/`     | Correção de erro                           | `fix/preco-latitude`  |
| `chore/`   | Configuração, dependências, infraestrutura | `chore/docker`        |
| `docs/`    | Somente documentação                       | `docs/guia-de-deploy` |

Fluxo: `developer` → branch da mudança → `developer` → homologação → `main`.
Não faça commits diretamente em `main` nem em `developer`.

No GitHub ficam apenas `main` e `developer`. As branches de mudança são locais: são
integradas em `developer` com `git merge --no-ff` e não são enviadas.

## Commits

Seguimos o padrão [Conventional Commits](https://www.conventionalcommits.org/pt-br/),
em português: `feat: adiciona filtro por categoria`.

## Documentação obrigatória

Toda branch atualiza, junto com o código:

1. O [CHANGELOG.md](CHANGELOG.md), na seção "Não lançado".
2. O README, se mudar a forma de instalar, executar ou usar o projeto.
3. Um novo arquivo em [docs/decisoes](docs/decisoes/), se houver uma escolha técnica importante.
