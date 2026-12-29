export const mission =
  'Fazer a tecnologia funcionar para que cada empresa possa cuidar do próprio trabalho.'

export interface CompanyValue {
  name: string
  description: string
  /** Cor do par de fios no padrão T568B, usado na página Sobre. */
  color: string
}

/** Quatro valores, como os quatro pares de fios de um cabo de rede. */
export const values: CompanyValue[] = [
  {
    name: 'Clareza',
    description:
      'Explicamos o problema, a solução e o preço sem jargão, antes de começar o serviço.',
    color: 'var(--orange)',
  },
  {
    name: 'Capricho',
    description:
      'Cabo identificado, rack organizado e computador testado. O que ninguém vê também conta.',
    color: 'var(--green)',
  },
  {
    name: 'Honestidade',
    description:
      'Indicamos o que a empresa precisa, mesmo quando a solução é consertar em vez de comprar.',
    color: 'var(--cable)',
  },
  {
    name: 'Compromisso',
    description:
      'O trabalho não termina na entrega. Acompanhamos até a equipe conseguir usar tudo.',
    color: 'var(--brown)',
  },
]

/**
 * Dados fictícios, em formatos que não pertencem a ninguém: números de telefone
 * no Brasil não começam com 0 e o domínio .example é reservado para exemplos.
 */
export const contact = [
  {
    label: 'Endereço',
    value: 'Rua das Conexões, 100, Bairro Modelo, Macaé/RJ, 00000-000',
  },
  { label: 'Telefone', value: '(22) 0000-0000' },
  { label: 'E-mail', value: 'contato@mitech.example' },
  { label: 'Atendimento', value: 'Segunda a sexta, das 8h às 18h' },
]
