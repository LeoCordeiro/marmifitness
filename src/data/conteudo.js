/**
 * Todo o texto do site vive aqui — nenhuma copy hardcoded em componente.
 * REGRA DE OURO: fala com DONO DE NEGÓCIO, nunca com consumidor final.
 */

export const empresa = {
  marca: 'MarmiFitness',
  razaoSocial: '65.419.238 JULIA DE ALMEIDA SILVA',
  cnpj: '65.419.238/0001-00',
  cnae: '10.96-1-00 — fabricação de alimentos e pratos prontos',
  cidade: 'São Paulo',
  bairro: 'Jardim Danfer',
  uf: 'SP',
  whatsapp: '5511927031607',
  whatsappExibicao: '(11) 92703-1607',
  email: 'comercial@marmifitness.com.br',
  instagram: 'marmi_fitness',
  instagramUrl: 'https://www.instagram.com/marmi_fitness/',
  reclameAqui: 'marmifitness',
  reclameAquiUrl: 'https://www.reclameaqui.com.br/empresa/marmifitness/'
}

export const microcopyB2B =
  'Atendemos exclusivamente pessoas jurídicas (CNPJ). Consumidor final encontra a MarmiFitness nos pontos parceiros.'

export const paraQuemE = [
  { titulo: 'Academias', descricao: 'Aluno sai do treino e leva a refeição pronta.' },
  { titulo: 'Mercados e minimercados', descricao: 'Giro alto no congelado, sem risco de encalhe.' },
  { titulo: 'Redes fitness', descricao: 'Uma negociação, várias unidades atendidas.' },
  { titulo: 'Lojas de suplemento', descricao: 'Ticket médio maior no mesmo cliente.' },
  { titulo: 'Studios e boxes', descricao: 'Espaço pequeno já comporta o freezer.' }
]

export const beneficios = [
  {
    id: 'estoque',
    label: 'Para o estabelecimento parceiro',
    titulo: 'Sem investimento em estoque',
    texto: 'O freezer chega pronto, adesivado e abastecido. Sua academia não compra estoque — só recebe.',
    icone: 'freezer'
  },
  {
    id: 'reposicao',
    label: 'Operação contínua',
    titulo: 'Reposição por nossa conta',
    texto: 'Acompanhamos o giro e reabastecemos periodicamente. Você não faz pedido, não controla estoque — só vende.',
    icone: 'ciclo'
  },
  {
    id: 'margem',
    label: 'Acerto financeiro',
    titulo: 'Margem por unidade vendida',
    texto: 'O acerto é por unidade vendida. Sem taxa fixa, sem mensalidade — o freezer só gera custo pra gente, nunca pra você.',
    icone: 'alta'
  }
]

/**
 * Números do modelo de parceria. São condições comerciais, não métricas de
 * tração: descrevem o que a MarmiFitness oferece, e não um histórico de vendas.
 * Ao rever a proposta comercial, ajustar aqui — os valores aparecem na home e
 * na página do modelo pelo mesmo componente.
 */
export const numeros = [
  { valor: 0, prefixo: 'R$ ', sufixo: '', rotulo: 'Investimento inicial' },
  { valor: 30, prefixo: '', sufixo: '%', rotulo: 'Margem por unidade' },
  { valor: 10, prefixo: '', sufixo: '', rotulo: 'Sabores no mix' },
  { valor: 7, prefixo: '', sufixo: ' dias', rotulo: 'Frequência de reposição' }
]

export const passos = [
  {
    numero: '01',
    titulo: 'Cadastro do estabelecimento',
    texto: 'Você envia os dados do ponto pelo formulário. Confirmamos o CNPJ e avaliamos o fluxo de público e o espaço disponível.'
  },
  {
    numero: '02',
    titulo: 'Instalação do freezer e do estoque inicial',
    texto: 'Levamos o freezer adesivado com a marca e o primeiro abastecimento. Nenhum valor é desembolsado pelo parceiro.'
  },
  {
    numero: '03',
    titulo: 'Reposição e acerto periódico',
    texto: 'Acompanhamos o giro, reabastecemos e fazemos o acerto por unidade vendida no período combinado.'
  }
]

export const responsabilidades = [
  { parte: 'MarmiFitness', itens: ['Fabricação das refeições', 'Freezer adesivado com a marca', 'Estoque inicial e reposições', 'Marketing e material de ponto de venda', 'Controle de validade e troca de produto parado'] },
  { parte: 'Estabelecimento parceiro', itens: ['Espaço para o freezer e tomada', 'Ligar o freezer na rede elétrica', 'Registrar as vendas conforme combinado', 'Manter o ponto acessível ao público'] }
]

export const perfilIdeal = [
  { titulo: 'Fluxo de público', texto: 'A partir de cem pessoas por dia o giro já se sustenta. Acima de trezentos, costuma pedir reposição mais frequente.' },
  { titulo: 'Espaço e tomada', texto: 'O freezer ocupa cerca de meio metro quadrado e precisa de uma tomada comum por perto.' },
  { titulo: 'Público alinhado', texto: 'Quem já procura alimentação e treino compra sem precisar ser convencido.' }
]

// as fotos entram por import para o bundler gerar a URL com hash e respeitar o base
import fotoFrango from '@/assets/prato-frango.webp'
import fotoCarne from '@/assets/prato-carne.webp'
import fotoLowCarb from '@/assets/prato-low-carb.webp'
import fotoVegetariano from '@/assets/prato-vegetariano.webp'
import fotoPeixe from '@/assets/prato-peixe.webp'
import fotoMassa from '@/assets/prato-massa.webp'

export const categoriasLinha = [
  { id: 'frango', nome: 'Frango', foto: fotoFrango, alt: 'Marmita MarmiFitness de frango grelhado com arroz, feijão e legumes', descricao: 'Peito grelhado ou desfiado, com acompanhamento de carboidrato e legumes.', destaque: 'Proteína magra' },
  { id: 'carne', nome: 'Carne', foto: fotoCarne, alt: 'Marmita MarmiFitness de carne bovina com guarnição', descricao: 'Cortes bovinos em preparo assado ou de panela, com guarnição.', destaque: 'Saciedade' },
  { id: 'lowcarb', nome: 'Low carb', foto: fotoLowCarb, alt: 'Marmita MarmiFitness da linha low carb', descricao: 'Proteína com vegetais no lugar do carboidrato tradicional.', destaque: 'Menos carboidrato' },
  { id: 'vegetariano', nome: 'Vegetariano', foto: fotoVegetariano, alt: 'Marmita MarmiFitness vegetariana com grãos e legumes', descricao: 'Preparos à base de grão, legume e proteína vegetal.', destaque: 'Sem carne' },
  { id: 'peixe', nome: 'Peixe', foto: fotoPeixe, alt: 'Marmita MarmiFitness de peixe com acompanhamento leve', descricao: 'Filés com acompanhamento leve, para o público que alterna proteína.', destaque: 'Variação do mix' },
  { id: 'massa', nome: 'Massa fit', foto: fotoMassa, alt: 'Marmita MarmiFitness de massa em porção controlada', descricao: 'Massas em porção controlada, para quem treina com volume.', destaque: 'Pré-treino' }
]

export const whiteLabel = {
  titulo: 'Sua marca, nossa cozinha',
  chamada: 'Fabricamos a linha de refeições que leva o nome da sua rede — do preparo à embalagem.',
  texto: 'Para redes de academia, marcas fitness e distribuidores que querem uma linha própria de marmitas congeladas sem montar uma cozinha. Produzimos sob a sua marca, no seu padrão de porção e embalagem, em lotes fechados.',
  itens: [
    { titulo: 'Receita e porcionamento', texto: 'Ajustamos gramagem e composição ao posicionamento da sua marca.' },
    { titulo: 'Embalagem com a sua identidade', texto: 'Rótulo, tabela nutricional e arte no seu padrão visual.' },
    { titulo: 'Produção por lote fechado', texto: 'Volume e periodicidade definidos em contrato, com previsão de entrega.' },
    { titulo: 'Fabricação própria', texto: 'CNAE de fabricação de pratos prontos — não somos revenda nem terceirizamos o preparo.' }
  ]
}

export const tiposEstabelecimento = [
  'Academia', 'Mercado ou minimercado', 'Rede fitness', 'Loja de suplemento', 'Studio ou box', 'Outro'
]

export const faixasFluxo = ['Até 100 pessoas por dia', 'De 100 a 300 pessoas por dia', 'Mais de 300 pessoas por dia']
