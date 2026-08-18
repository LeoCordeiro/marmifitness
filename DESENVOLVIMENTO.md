# MarmiFitness — documentação técnica

Site institucional B2B da fábrica de marmitas fit que fornece exclusivamente para
empresas, em regime de consignação.

## Empresa

- Razão social: 65.419.238 JULIA DE ALMEIDA SILVA (empresário individual)
- Marca: MarmiFitness · CNPJ 65.419.238/0001-00
- CNAE 10.96-1-00 — fabricação de alimentos e pratos prontos
- Jardim Danfer, São Paulo/SP

## Modelo de negócio (o que o site precisa vender)

Freezer adesivado da marca + estoque em **consignação** no estabelecimento parceiro.
O parceiro não investe em mercadoria — cede o espaço e vende; acerto por unidade
vendida. A MarmiFitness cuida de produção, reposição periódica e marketing da marca.

- **Parceiros PJ:** academias, mercados, redes fitness, lojas de suplemento, studios
- **Consumidor final compra NO PARCEIRO**, nunca direto da fábrica
- **Receita:** margem de fabricação por unidade vendida + comissão do parceiro embutida
- **Frente futura:** fabricação white label para redes/marcas

## ⛔ Regra de ouro — linguagem B2B

Toda copy, CTA e formulário fala com **dono de negócio**, nunca com consumidor final.

| Proibido | Correto |
|---|---|
| "peça a sua", "experimente", "compre agora" | "leve para seu estabelecimento" |
| "monte seu combo" | "seja um ponto de venda" |
| "delivery para você" | "aumente o faturamento da sua academia" |

Sem e-commerce, sem carrinho, sem preço de varejo exposto. A página "A Linha" é
vitrine para convencer o parceiro de que o mix vende — **sem preço e sem botão de compra**.

## Identidade visual

Paleta oficial (hex confirmados no arquivo da logo):

- Grafite `#212C3A` — estrutural: texto, cabeçalho, fundos de seção de impacto
- Verde-lima `#80CC28` — energia: CTA, destaque, a linha de pulso
- Branco `#FFFFFF` — fundo principal, respiro

Regras fechadas:

- A **linha de pulso** é o elemento de assinatura da marca — divisor de seção,
  sublinhado de título, costura entre faixas. Sempre verde-lima.
- Verde-lima é **acento**, nunca fundo de área grande (cansa e estoura contraste)
- Grafite pode ser fundo de seção inteira, com texto branco e pulso verde
- Fotografia: produto real em contexto de ponto de venda. Nada de banco de imagem genérico.
- **Tipografia:** Archivo (display) + IBM Plex Sans (corpo) + IBM Plex Mono (números)

### Contrato visual

`design-previews/guia-visual.html` é a fonte de verdade do visual: style tile com a
paleta e o papel de cada cor, escala tipográfica, estados de botão, card de benefício
e o divisor de pulso. Toda tela nova é comparada contra ele.

Conflitos já resolvidos (não reabrir sem motivo):

- **Botão**: radius 6px, caixa de frase, sombra no hover + anel de pulso expandindo.
  Um só estilo de botão no site inteiro.
- **H1 do hero**: Archivo 900 reto com uma palavra em itálico lima — itálico com escassez.
- **H2 das seções**: itálico em faixa escura, reto em faixa clara. A alternância vira tipografia.
- **Antes da faixa de números** a divisa é o fio de pulso fino, não corte diagonal — a
  diagonal deixava um ombro claro por cima dos blocos escuros.
- **Células de número centralizadas**: são full-bleed e não têm como alinhar à margem
  do container em toda largura de tela.

### Tokens (transcritos no tema Vuetify — nenhum hex à mão em componente)

| Token | Hex | Papel |
|---|---|---|
| `branco` | `#FFFFFF` | fundo do hero e superfícies |
| `lima` | `#80CC28` | CTA, costura, ícone sobre escuro |
| `grafite` | `#212C3A` | títulos e texto sobre claro |
| `grafite-profundo` | `#161F2B` | fundo das faixas escuras |
| `neutro-claro` | `#F1F4F6` | fundo das faixas claras |
| `lima-texto` | `#4A7A18` | label/ícone sobre fundo claro — o lima oficial reprova AA em texto pequeno |
| `lima-hover` | `#68A621` | botão pressionado |
| `grafite-elevado` | `#304054` | superfície sobre fundo escuro |
| `grafite-muted` | `#57677A` | corpo de texto sobre claro |
| `linha-neutra` | `#DAE2E7` | hairline, bordas, divisores |

### Ativos da marca

| Arquivo | Uso |
|---|---|
| `marca/Marmifitness.png` | logo oficial raster (símbolo + wordmark) |
| `marca/Marmifitness.svg` | ⚠️ **não é vetorial** — é o PNG embutido em base64 num wrapper SVG. Não escala nem anima. |
| `src/components/LogoMarmi.vue` | símbolo vetorial redesenhado — usado no site e no favicon, e é o que permite animar o pulso |
| `public/favicon.svg` | ícone da aba, com inversão de cor em tema escuro |

## Estrutura

```
src/
├── components/         CabecalhoSite, RodapeSite, CosturaPulso, FaixaNumeros,
│                       BlocoBeneficio, LogoMarmi, IlustracaoPrato, IlustracaoFreezer,
│                       FotoFreezer, CabecalhoPagina, IconeBeneficio
├── views/              Home, Modelo, Linha, WhiteLabel, PontoVenda, Contato,
│                       Consignacao, Privacidade, Termos, NaoEncontrado
├── data/conteudo.js    TODA a copy do site — nada hardcoded em componente
├── styles/marca.css    sistema visual (tokens + classes .mf-*)
├── plugins/vuetify.js  tema com os tokens do contrato visual
├── directives/         v-revelar (scroll reveal), v-contar (count-up)
└── utils/cnpj.js       validação de CNPJ com dígito verificador
```

## Motion — "energia controlada"

Um momento de destaque, resto contido. Site B2B precisa parecer competente, não hiperativo.

- Hero: a linha de pulso se desenha via `stroke-dashoffset`, uma vez
- Foto do freezer: entrada + brilho varrendo a silhueta + flutuação lenta + parallax
- Números: count-up ao entrar na viewport
- Cards: stagger curto, hover com elevação e o pulso como sublinhado
- `prefers-reduced-motion` respeitado sempre

## Regras técnicas que não devem ser revertidas

- **`<img>` normal, nunca `v-img`**
- **Roteamento por hash** (`createWebHashHistory`) — dispensa regra de redirect no host
- **Sem plugin PWA** — incompatível com Node 24
- **Costura diagonal com `<polygon>` em SVG, nunca `clip-path`** — `clip-path` quebra o
  disparo do IntersectionObserver usado no scroll-reveal
- **`.nav-links a:not(.btn)`** — sem o `:not`, a cor do link vence a do botão e o CTA do
  cabeçalho perde o contraste calculado
- **Máscara de campo em `watch`, nunca no caminho do `v-model`** — formatar dentro do
  binding trava a revalidação do Vuetify e a mensagem de erro fica grudada
- **Números carregam o valor final no HTML** e são zerados pela diretiva: sem JS o site
  mostra 30%, não 0%
- **Espaço antes do trecho em itálico vai na interpolação** (`{{ ' ' + grifo }}`): espaço
  entre tags é colapsado pelo compilador e resolver por CSS conserta só o visual — o texto
  copiado e o leitor de tela continuam lendo grudado
- **Imagem grande entra por `import`**, não por `public/` com caminho absoluto: assim o
  bundler gera a URL com hash e respeita o `base` do build
- **O brilho que varre o freezer usa a própria imagem como `mask-image`** — se a foto
  trocar, trocar nos dois lugares (o `<img>` e a `mask-image`)
- **O `stroke` do favicon vai como atributo**, não só na folha de estilo interna: em
  contexto que ignora o CSS do SVG o traço cairia para `none` e o ícone sumiria

## Copy e conteúdo

- Nunca Title Case em português — "Seja um ponto de venda", não "Seja Um Ponto De Venda"
- Zero jargão em inglês onde existe equivalente em PT-BR
- Empresa nova **não fabrica métrica de tração**. Os números exibidos são condições
  comerciais (margem oferecida, mix, prazo de reposição, investimento inicial R$ 0),
  não histórico de vendas.
- Componente nativo do Vuetify antes de qualquer CSS custom
