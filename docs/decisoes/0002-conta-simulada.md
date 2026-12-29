# 0002 - Conta de cliente simulada no navegador

- Data: 2026-12-29
- Situação: aceita

## Contexto

A loja precisa de login, cadastro e área do cliente, mas não tem API nem banco de
dados (decisão 0001).

## Decisão

- Guardar as contas no `localStorage` do navegador, com nome, CPF, e-mail e endereço.
- Guardar da senha apenas o hash PBKDF2-SHA-256, com sal por conta e 600 mil iterações.
- Avisar no cadastro que a conta é uma demonstração e pedir uma senha exclusiva.
- Mostrar só parte do CPF e permitir excluir a conta e os dados na área do cliente.

## Consequências

- A conta existe em um só navegador e some se os dados do site forem apagados.
- Não há recuperação de senha, porque não existe servidor para enviar e-mails.
- Quem tem acesso ao computador consegue ler os dados salvos. **Isto não é autenticação
  real** e não deve receber dados de clientes de verdade.
- O cadastro exige `localhost` ou HTTPS, por usar a Web Crypto API.
- Com uma API, só `src/auth/accountStorage.ts` precisa ser substituído.
