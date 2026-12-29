# Histórico de mudanças

Formato baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/).

## [Não lançado]

## [1.0.0] - 2026-12-29

### `docs/branches-no-github`

- Define que só `main` e `developer` são enviadas ao GitHub.

### `feature/visual-moderno`

- Refaz cores, títulos, menu, cartões e superfícies do site (decisão 0003).
- Transforma o cabo da página inicial em filtro: cada par de fios liga em uma categoria.
- Leva a busca para a abertura e mantém o menu visível durante a rolagem.
- Anima a foto do cartão até a página do produto, nos navegadores que permitem.

### `feature/historico-pedidos`

- Mostra na área do cliente os pedidos feitos com a conta, do mais recente ao mais antigo.
- Guarda só o resumo do pedido, no navegador e separado por conta (decisão 0002).
- Apaga os pedidos junto com a conta.

### `fix/design-e-acessibilidade`

- Reduz a abertura da página inicial, para os produtos aparecerem antes.
- Separa produtos de serviços e renomeia o filtro "Redes" para "Roteadores".
- Mostra as fotos dos produtos sem ampliar além do tamanho do arquivo.
- Reforça o contorno de foco, leva o foco à página aberta e aumenta links pequenos.
- Mantém o menu em uma linha em celulares de 360 px.

### `fix/funcionamento-e-servidor`

- Preenche o pedido com os dados da conta, também ao entrar durante a compra.
- Mantém carrinho e login iguais em todas as abas abertas.
- Mostra uma página em português quando ocorre um erro inesperado.
- Responde 404 para arquivos inexistentes e adiciona `robots.txt` e `Permissions-Policy`.

### `feature/area-cliente`

- Adiciona "Entrar" ao menu, com modal de login e de cadastro.
- Adiciona a área do cliente, com dados cadastrados, saída e exclusão da conta.
- Guarda a conta apenas no navegador, com hash da senha (decisão 0002).
- Reúne máscaras, validações e estado de formulários em código compartilhado.

### `feature/icone-carrinho`

- Troca a palavra "Carrinho" do menu por um ícone com a quantidade de itens.

### `feature/pagina-sobre`

- Reescreve a página Sobre, com história, missão e quatro valores.
- Troca endereço, telefone e e-mail por dados fictícios que não pertencem a ninguém.

### `feature/servicos-orcamento`

- Adiciona os serviços Estrutura de redes, Configuração de servidores e Configuração de estações de trabalho, sob orçamento.
- Adiciona a página de solicitação de orçamento, simulada como o pedido.
- Troca as fotos do Técnico de Informática e registra os créditos em `docs/creditos-imagens.md`.

### `fix/menu-celular`

- Mantém os itens do menu em uma só linha no celular.

### `chore/testes-ci`

- Adiciona testes de carrinho, busca, validações e do pedido completo.
- Adiciona CI no GitHub Actions com lint, formatação, tipos, testes e Docker.

### `feature/carrinho-pedido`

- Adiciona carrinho salvo no navegador, com total à vista e mensalidade separados.
- Adiciona pedido simulado com validação de CPF, e-mail, telefone, CEP e endereço.
- Não pede dados de cartão nem envia ou salva dados pessoais.

### `fix/ajustes-visuais`

- Corrige o cabo da página inicial, que era cortado no meio da tela.
- Impede que uma página aberta pelo endereço herde a rolagem da anterior.
- Descreve cada foto dos produtos para leitores de tela.

### `chore/docker`

- Adiciona Dockerfile em etapas, com imagem final nginx sem usuário root.
- Adiciona Docker Compose com os serviços `web` (compilado) e `dev` (atualização automática).
- Configura rotas da SPA, cache e cabeçalhos de segurança no nginx.

### `feature/frontend-react`

- Reescreve o site em React, TypeScript e Vite, com novo design responsivo.
- Adiciona busca, filtro por categoria e página 404.
- Centraliza os produtos em `src/data/products.ts`.
- Corrige o SSD do Latitude 5420 (512 GB nas duas telas), o preço mensal do técnico, os textos e as descrições de imagem.
- Informa o total com juros nos parcelamentos.
- Remove o formulário que expunha dados do cartão na URL e os links para perfis pessoais.

### `chore/setup-repositorio`

- Adiciona README, guia de contribuição, histórico de mudanças e registro de decisões.
- Define as branches `main` (produção) e `developer` (homologação).
- Padroniza codificação, indentação e fim de linha dos arquivos.

## [0.1.0] - 2022-02-16

- Versão original da faculdade, em HTML e Bootstrap.
