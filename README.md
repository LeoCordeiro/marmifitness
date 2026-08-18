# MarmiFitness — site institucional B2B

Site da fábrica de marmitas fit que fornece **exclusivamente para empresas**, em regime
de consignação. Vue 3 + Vuetify 3 + Vite.

## Rodar

```bash
npm install
npm run dev        # desenvolvimento, http://localhost:5180
```

```bash
npm run build      # gera dist/
npm run preview    # serve o build, http://localhost:4173
```

Node 24. O plugin PWA foi deliberadamente deixado de fora por incompatibilidade.

## Deploy (Netlify)

Build command `npm run build`, publish directory `dist`. O roteamento é por **hash**
(`createWebHashHistory`), então não é preciso regra de redirect para SPA.

## Estrutura

```
src/
├── components/         CabecalhoSite, RodapeSite, CosturaPulso, FaixaNumeros,
│                       BlocoBeneficio, LogoMarmi, IlustracaoPrato, IlustracaoFreezer
├── views/              Home, Modelo, Linha, WhiteLabel, PontoVenda, Contato,
│                       Consignacao, Privacidade, Termos, NaoEncontrado
├── data/conteudo.js    a copy do site — nada hardcoded em componente
├── styles/marca.css    sistema visual (tokens + classes .mf-*)
├── plugins/vuetify.js  tema com os tokens do guia visual
├── directives/         v-revelar (scroll reveal), v-contar (count-up)
└── utils/cnpj.js       validação de CNPJ com dígito verificador
```

## Onde mexer no conteúdo

| O que | Onde |
|---|---|
| WhatsApp, e-mail, Instagram, Reclame Aqui | `src/data/conteudo.js` → `empresa` |
| Números do modelo (margem, mix, prazo, investimento) | `src/data/conteudo.js` → `numeros` |
| Benefícios, passos, categorias da linha, white label | `src/data/conteudo.js` |
| Regras da consignação | `src/views/ConsignacaoView.vue` |

Nenhum texto fica hardcoded em componente — tudo vem de `conteudo.js`, com exceção
das páginas de documento (consignação, privacidade e termos), onde a redação corrida
faz parte do próprio documento.

O hero usa a **foto do freezer adesivado** (`src/assets/freezer-marmifitness.webp`),
com o fundo recortado. O recorte é flood fill a partir das bordas com guarda de
luminância — o script está em `scripts/recorta-fundo.py`, para quando chegar foto nova.
A ilustração esquemática do freezer segue em uso na página "O modelo", onde explicar o
arranjo funciona melhor que fotografar. As categorias da linha ainda usam ilustração
própria, declarada como tal na página, até a produção fotográfica dos pratos ficar pronta.

## Regras que não devem ser revertidas

- **Copy é B2B.** Fala com dono de negócio, nunca com consumidor final. Sem carrinho,
  sem preço, sem "peça já". A página "A Linha" é vitrine, não catálogo de venda.
- **`<img>` normal, nunca `v-img`.**
- **Costura diagonal com `<polygon>` em SVG, nunca `clip-path`** — `clip-path` quebra o
  disparo do IntersectionObserver usado no scroll-reveal.
- **`.nav-links a:not(.btn)`** — sem o `:not`, a cor do link vence a do botão e o CTA do
  header perde o contraste calculado.
- **Máscara de campo em `watch`, nunca no caminho do `v-model`** — formatar dentro do
  binding trava a revalidação do Vuetify e a mensagem de erro fica grudada.
- **Números carregam o valor final no HTML** e são zerados pela diretiva: sem JS o site
  mostra 30%, não 0%.
- **`prefers-reduced-motion` respeitado** em toda animação.
- **Imagem grande entra por `import`**, não por `public/` com caminho absoluto: assim o
  Vite gera a URL com hash e respeita o `base` do build.
- **O brilho que varre o freezer usa a própria imagem como `mask-image`** — é o que faz a
  luz correr pela silhueta em vez de por um retângulo. Se a foto trocar, trocar nos dois
  lugares (o `<img>` e a `mask-image`).

## Como validar

Compilar não é funcionar. O que foi verificado no navegador, com o build servido:

- 9 rotas × desktop/mobile: sem erro de JS, sem overflow horizontal, sem contraste
  abaixo de AA, sem link vazio, h1 presente, Archivo + IBM Plex Sans + IBM Plex Mono
  realmente renderizando
- Formulário: bloqueia envio vazio, recusa CNPJ com dígito verificador errado, aceita
  válido, recusa telefone incompleto e monta a mensagem de WhatsApp com todos os campos
- Validador de CNPJ: 15 casos, incluindo sequências repetidas e o CNPJ real da empresa

**Ao tirar screenshot em Chrome headless, use `--force-prefers-reduced-motion`.** Sob
virtual-time as animações não completam e a página aparece "lavada" (tudo em opacity
intermediária) — o screenshot mente, não o site.

## Guia visual

`design-previews/guia-visual.html` é a fonte de verdade do visual — paleta, escala
tipográfica, estados de botão e o divisor de pulso. As decisões de arquitetura e as
regras de conteúdo estão em [DESENVOLVIMENTO.md](DESENVOLVIMENTO.md).
