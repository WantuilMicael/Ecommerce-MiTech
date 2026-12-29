import type { Category, PricedProduct, Product } from '../types/product'

export const categories: { id: Category; label: string }[] = [
  { id: 'notebooks', label: 'Notebooks' },
  { id: 'redes', label: 'Roteadores' },
  { id: 'servicos', label: 'Serviços' },
]

export const products: Product[] = [
  {
    slug: 'notebook-xps-13',
    name: 'Notebook XPS 13',
    category: 'notebooks',
    priceInCents: 1269900,
    billing: 'once',
    paymentNote: 'Ou 12x de R$ 1.141,58 com juros (total de R$ 13.698,96)',
    highlights: [
      'Intel Core i7-1185G7',
      'Tela touch Ultra HD+ de 13,4"',
      '16 GB de memória',
      'SSD de 1 TB',
    ],
    specsTitle: 'Especificações',
    specs: [
      'Intel Core i7-1185G7 de até 4,8 GHz, quad-core, 11ª geração, cache de 12 MB',
      'Windows 10 Home Single Language de 64 bits, em português',
      'Placa de vídeo integrada Intel Iris Xe Graphics',
      'Tela touch UHD+ de 13,4" (3840 x 2400), 500 nits, com borda infinita e antimanchas',
      'Memória soldada de 16 GB, LPDDR4X, 4267 MHz, sem expansão',
      'SSD de 1 TB PCIe NVMe M.2',
      'Webcam widescreen de alta definição (720p)',
      'Placa de rede Killer Wireless AX1650 (Wi-Fi 6) e Bluetooth 5.1',
      'Bateria integrada de 4 células e 52 Wh',
      '1 ano de garantia básica via correios',
    ],
    images: [
      {
        src: '/imagens/produtos/xps-1.jpg',
        alt: 'Notebook XPS 13 aberto, visto na diagonal',
      },
      {
        src: '/imagens/produtos/xps-2.jpg',
        alt: 'Notebook XPS 13 aberto em V, visto de lado',
      },
      {
        src: '/imagens/produtos/xps-3.jpg',
        alt: 'Teclado do Notebook XPS 13 visto de cima',
      },
    ],
    maxQuantity: 10,
  },
  {
    slug: 'roteador-archer-ax73',
    name: 'Roteador TP-Link Archer AX73',
    category: 'redes',
    priceInCents: 102706,
    billing: 'once',
    paymentNote: 'Ou 12x de R$ 102,26 com juros (total de R$ 1.227,12)',
    highlights: [
      'Wi-Fi 6 AX5400',
      '6 antenas externas',
      '4 portas LAN Gigabit',
      '1 porta WAN Gigabit',
    ],
    specsTitle: 'Especificações',
    specs: [
      'Wi-Fi 6 de 5400 Mbps para navegação, streaming em 8K e downloads simultâneos',
      'Estrutura 4T4R e HE160 na banda de 5 GHz',
      '5 GHz: 4804 Mbps (802.11ax, HE160)',
      '2,4 GHz: 574 Mbps (802.11ax)',
      '6 antenas fixas de alto desempenho',
      'CPU triple-core de 1,5 GHz',
      '1 porta WAN Gigabit',
      '4 portas LAN Gigabit',
      '1 porta USB 3.0',
      '1 ano de garantia básica via correios',
    ],
    images: [
      {
        src: '/imagens/produtos/roteador-1.jpg',
        alt: 'Roteador Archer AX73 com seis antenas, visto de frente',
      },
      {
        src: '/imagens/produtos/roteador-2.jpg',
        alt: 'Lateral do roteador Archer AX73 com a porta USB',
      },
      {
        src: '/imagens/produtos/roteador-3.jpg',
        alt: 'Traseira do roteador Archer AX73 com as portas WAN e LAN',
      },
    ],
    maxQuantity: 10,
  },
  {
    slug: 'notebook-latitude-5420',
    name: 'Notebook Latitude 5420',
    category: 'notebooks',
    priceInCents: 1377500,
    billing: 'once',
    paymentNote: 'Ou 12x de R$ 1.231,25 com juros (total de R$ 14.775,00)',
    highlights: [
      'Intel Core i7-1185G7 vPro',
      'Tela HD de 14"',
      '16 GB de memória',
      'SSD de 512 GB',
    ],
    specsTitle: 'Especificações',
    specs: [
      'Intel Core i7-1185G7 vPro de 3 GHz até 4,8 GHz, 4 núcleos, 11ª geração, cache de 12 MB',
      'Windows 10 Pro de 64 bits, em português',
      'Placa de vídeo integrada Intel Iris Xe Graphics',
      'Tela HD de 14" (1366 x 768), antirreflexo, TN, 220 nits, com câmera HD',
      'Memória de 16 GB DDR4, 3200 MHz, expansível até 32 GB (2 slots SODIMM)',
      'SSD de 512 GB PCIe NVMe M.2',
      'Teclado retroiluminado em português (padrão ABNT)',
      'Bateria de 3 células e 42 Wh, compatível com ExpressCharge',
      '1 ano de garantia básica via correios',
    ],
    images: [
      {
        src: '/imagens/produtos/latitude-1.jpg',
        alt: 'Notebooks Latitude 5420, um de frente e outro de costas',
      },
      {
        src: '/imagens/produtos/latitude-2.jpg',
        alt: 'Notebook Latitude 5420 aberto, visto na diagonal',
      },
      {
        src: '/imagens/produtos/latitude-3.jpg',
        alt: 'Tela do Notebook Latitude 5420 vista de frente',
      },
    ],
    maxQuantity: 10,
  },
  {
    slug: 'tecnico-de-informatica',
    name: 'Técnico de Informática',
    category: 'servicos',
    priceInCents: 8000,
    billing: 'monthly',
    paymentNote: 'Ou contrato de 1 ano por R$ 900,00',
    highlights: [
      'Manutenção e formatação',
      'Cabeamento e crimpagem',
      'Suporte a roteadores',
      'Suporte a impressoras',
    ],
    specsTitle: 'Serviços prestados',
    specs: [
      'Manutenção em computadores e notebooks',
      'Suporte a impressoras',
      'Cabeamento estruturado',
      'Formatação',
      'Desenvolvimento de software',
      'Suporte a sistemas',
      'Manutenção de rede',
      'Configuração de roteadores',
      'Manutenção em ar-condicionado',
    ],
    images: [
      {
        src: '/imagens/produtos/tecnico-1.jpg',
        alt: 'Técnico montando os componentes de um computador',
      },
    ],
    maxQuantity: 1,
  },
  {
    slug: 'estrutura-de-redes',
    name: 'Estrutura de redes',
    category: 'servicos',
    billing: 'quote',
    highlights: [
      'Cabeamento estruturado',
      'Organização de racks',
      'Switches e roteadores',
      'Wi-Fi para empresas',
    ],
    specsTitle: 'O que podemos fazer',
    specs: [
      'Projeto da rede de acordo com o espaço e o número de pontos',
      'Passagem, crimpagem e identificação de cabos',
      'Montagem e organização de racks',
      'Instalação de switches, roteadores e pontos de acesso Wi-Fi',
      'Testes de conexão em todos os pontos',
    ],
    images: [
      {
        src: '/imagens/produtos/redes-1.jpg',
        alt: 'Cabos de rede azuis e cinza ligados a um painel com portas numeradas',
      },
    ],
  },
  {
    slug: 'configuracao-de-servidores',
    name: 'Configuração de servidores',
    category: 'servicos',
    billing: 'quote',
    highlights: [
      'Instalação do sistema',
      'Usuários e permissões',
      'Arquivos compartilhados',
      'Rotina de backup',
    ],
    specsTitle: 'O que podemos fazer',
    specs: [
      'Instalação e configuração do sistema operacional',
      'Criação de usuários, grupos e permissões de acesso',
      'Compartilhamento de arquivos e impressoras',
      'Configuração de backup',
      'Atualizações e ajustes de segurança',
    ],
    images: [
      {
        src: '/imagens/produtos/servidores-1.jpg',
        alt: 'Três servidores Dell empilhados em um rack',
      },
    ],
  },
  {
    slug: 'configuracao-de-estacoes-de-trabalho',
    name: 'Configuração de estações de trabalho',
    category: 'servicos',
    billing: 'quote',
    highlights: [
      'Computadores prontos para uso',
      'Instalação de programas',
      'Conexão à rede e impressoras',
      'Transferência de arquivos',
    ],
    specsTitle: 'O que podemos fazer',
    specs: [
      'Montagem e instalação de computadores, monitores e acessórios',
      'Instalação do sistema e dos programas usados pela equipe',
      'Conexão à rede, às impressoras e aos arquivos da empresa',
      'Transferência de arquivos do computador antigo',
      'Padronização das configurações entre os computadores',
    ],
    images: [
      {
        src: '/imagens/produtos/estacoes-1.jpg',
        alt: 'Escritório com fileiras de mesas, monitores e notebooks',
      },
    ],
  },
]

export function findProduct(slug: string | undefined): Product | undefined {
  return products.find((product) => product.slug === slug)
}

/** Busca apenas itens que podem ir para o carrinho. */
export function findPricedProduct(slug: string): PricedProduct | undefined {
  const product = findProduct(slug)
  return product?.billing === 'quote' ? undefined : product
}
