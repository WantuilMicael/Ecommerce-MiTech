# 0003 - Identidade visual

- Data: 2026-12-29
- Situação: aceita

## Contexto

O site precisava de uma aparência mais moderna, sem parecer um modelo pronto.

## Decisão

- O menu e a abertura são a capa azul de um cabo de rede. Dela saem os quatro pares do
  padrão T568B, e cada par liga em um filtro de categoria.
- As cores dos pares só aparecem com função: categorias na página inicial e valores na
  página Sobre. O azul é a cor de ação.
- Fundo azul-claro em todo o site, com superfícies brancas (`.tile`) sem sombra.
- Uma só família, Archivo, com títulos na largura expandida.
- Movimento só em dois momentos: o cabo se desenrola ao abrir a página inicial e a foto vai
  do cartão até a página do produto. Ambos respeitam a preferência por menos movimento.

## Consequências

- Uma nova categoria exige uma cor em `src/components/CategoryCable.tsx`, e o cabo só tem
  quatro pares.
- As fotos dos produtos têm 450 px de largura e não devem ser ampliadas.
