# 0001 - Somente front-end, em React

- Data: 2026-12-29
- Situação: aceita

## Contexto

O site original tinha 7 páginas HTML com menu, rodapé e layout copiados entre si.
O formulário de pedido usava GET e colocava CPF e dados do cartão na URL.

## Decisão

- Reescrever o site em React com TypeScript e Vite.
- Manter os produtos em um arquivo local, sem API nem banco de dados.
- Simular o pedido no navegador, sem envio de dados.
- Nunca pedir número, validade ou código de segurança de cartão.
- Substituir o Bootstrap editado à mão por CSS Modules com variáveis de tema.

## Consequências

- Um produto novo exige apenas um registro em `src/data/products.ts`.
- Pedidos reais exigirão uma API e um provedor de pagamento no futuro.
