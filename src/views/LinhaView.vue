<script setup>
import CabecalhoPagina from '@/components/CabecalhoPagina.vue'
import CosturaPulso from '@/components/CosturaPulso.vue'
import { categoriasLinha, empresa, microcopyB2B } from '@/data/conteudo'
</script>

<template>
  <div>
    <CabecalhoPagina
      label="A linha"
      titulo="O mix que faz o freezer"
      grifo="girar"
      chamada="Categorias pensadas para o público que treina. Variedade suficiente para o cliente voltar sem enjoar do cardápio."
    />

    <!-- vitrine institucional: sem preço e sem botão de compra. O objetivo é
         convencer o parceiro de que o mix vende, não vender ao consumidor. -->
    <section class="mf-faixa-branca mf-secao mf-vitrine">
      <div class="mf-container">
        <div class="mf-cardapio">
          <article
            v-for="(c, i) in categoriasLinha"
            :key="c.id"
            class="mf-cartao"
            v-revelar="{ atraso: (i % 3) * 90 }"
          >
            <div class="mf-cartao__arte">
              <img class="mf-cartao__foto" :src="c.foto" :alt="c.alt" width="760" height="760" loading="lazy" decoding="async">
            </div>
            <div class="mf-cartao__corpo">
              <span class="mf-label mf-cartao__destaque">{{ c.destaque }}</span>
              <h2 class="mf-h3">{{ c.nome }}</h2>
              <span class="mf-tick mf-cartao__tick" />
              <p class="mf-corpo">{{ c.descricao }}</p>
            </div>
          </article>
        </div>

        <p class="mf-nota-arte">
          As imagens representam as categorias do mix. Composição e gramagem podem
          variar conforme o lote e o que for combinado com o ponto de venda.
        </p>
      </div>
    </section>

    <CosturaPulso de="branco" para="escuro" sentido="desce" />

    <!-- procedência: o CNAE de fabricação é argumento comercial -->
    <section class="mf-faixa-escura mf-secao">
      <div class="mf-container mf-selo">
        <div class="mf-selo__texto">
          <span class="mf-label">Procedência</span>
          <h2 class="mf-h2 mf-selo__titulo">Fabricação própria, não revenda</h2>
          <span class="mf-tick mf-selo__tick" />
          <p class="mf-corpo mf-selo__corpo">
            A MarmiFitness é registrada sob o CNAE {{ empresa.cnae }}. As refeições são
            produzidas por nós — não intermediamos a produção de terceiros. Para o
            parceiro isso significa um único responsável por qualidade, validade e
            reposição do que está no freezer.
          </p>
          <ul class="mf-selo__lista">
            <li>Controle de validade e troca de produto parado por nossa conta</li>
            <li>Padrão de porção e embalagem constante entre lotes</li>
            <li>Rastreabilidade do que foi entregue em cada ponto</li>
          </ul>
        </div>
        <div class="mf-selo__cartao">
          <span class="mf-label">Razão social</span>
          <p class="mf-selo__dado">{{ empresa.razaoSocial }}</p>
          <span class="mf-label">CNPJ</span>
          <p class="mf-selo__dado mf-selo__dado--mono">{{ empresa.cnpj }}</p>
          <span class="mf-label">Atividade</span>
          <p class="mf-selo__dado">{{ empresa.cnae }}</p>
          <span class="mf-label">Unidade</span>
          <p class="mf-selo__dado">{{ empresa.bairro }}, {{ empresa.cidade }}/{{ empresa.uf }}</p>
        </div>
      </div>
    </section>

    <CosturaPulso de="escuro" para="claro" sentido="sobe" />

    <section class="mf-faixa-clara mf-secao">
      <div class="mf-container mf-cta">
        <span class="mf-tick" />
        <h2 class="mf-h2 mf-cta__titulo">Leve essa linha para o seu estabelecimento</h2>
        <p class="mf-corpo mf-cta__texto">
          O mix é definido junto com o parceiro, conforme o perfil de quem frequenta o ponto.
        </p>
        <div class="mf-cta__acoes">
          <v-btn class="mf-btn mf-btn--primario" to="/seja-ponto-de-venda" size="large">
            Seja um ponto de venda
          </v-btn>
          <RouterLink class="mf-link" to="/white-label">Quero minha própria marca →</RouterLink>
        </div>
        <p class="mf-microcopy">{{ microcopyB2B }}</p>
      </div>
    </section>
  </div>
</template>

<style scoped>
.mf-cardapio { display: grid; gap: 24px; grid-template-columns: 1fr }
@media (min-width: 640px) { .mf-cardapio { grid-template-columns: repeat(2, minmax(0, 1fr)) } }
@media (min-width: 1040px) { .mf-cardapio { grid-template-columns: repeat(3, minmax(0, 1fr)) } }

.mf-cartao {
  border: 1px solid var(--mf-linha-neutra); border-radius: 10px; overflow: hidden;
  background: var(--mf-branco); display: flex; flex-direction: column;
  transition: box-shadow .22s ease, transform .22s ease, border-color .22s ease;
}
.mf-cartao:hover {
  box-shadow: 0 10px 28px rgba(33,44,58,.11);
  transform: translateY(-3px);
  border-color: rgba(128,204,40,.5);
}
.mf-cartao__arte { background: var(--mf-branco); border-bottom: 1px solid var(--mf-linha-neutra); overflow: hidden }
.mf-cartao__foto {
  display: block; width: 100%; height: auto; aspect-ratio: 1 / 1; object-fit: cover;
  transition: transform .45s cubic-bezier(.2,.7,.3,1);
}
.mf-cartao:hover .mf-cartao__foto { transform: scale(1.045) }
@media (prefers-reduced-motion: reduce) {
  .mf-cartao__foto { transition: none }
  .mf-cartao:hover .mf-cartao__foto { transform: none }
}
.mf-cartao__corpo { padding: 24px }
.mf-cartao__destaque { margin-bottom: 10px }
.mf-cartao__tick { margin: 12px 0 14px }
@media (prefers-reduced-motion: reduce) {
  .mf-cartao { transition: none }
  .mf-cartao:hover { transform: none }
}

.mf-nota-arte {
  margin-top: 32px; font-size: 13px; line-height: 1.55; max-width: 560px;
  color: var(--mf-grafite-muted); border-left: 3px solid var(--mf-linha-neutra); padding-left: 12px;
}

/* ---------- selo de procedência ---------- */
.mf-selo { display: grid; gap: 40px; grid-template-columns: 1fr; align-items: start }
@media (min-width: 900px) { .mf-selo { grid-template-columns: 1.4fr 1fr; gap: 56px } }
.mf-selo__titulo { margin-top: 12px }
.mf-selo__tick { margin: 16px 0 20px }
.mf-selo__corpo { max-width: 620px }
.mf-selo__lista { list-style: none; padding: 0; margin: 22px 0 0 }
.mf-selo__lista li {
  color: rgba(255,255,255,.72); font-size: 16px; margin-bottom: 10px;
  padding-left: 18px; position: relative;
}
.mf-selo__lista li::before {
  content: ""; position: absolute; left: 0; top: 11px;
  width: 8px; height: 3px; background: var(--mf-lima); border-radius: 2px;
}
.mf-selo__cartao {
  border: 1px solid rgba(255,255,255,.16); border-radius: 10px; padding: 28px;
  background: var(--mf-grafite-elevado);
}
.mf-selo__dado { margin: 6px 0 20px; color: #fff; font-size: 15px; line-height: 1.5 }
.mf-selo__dado--mono { font-family: var(--mf-mono); letter-spacing: .02em }

.mf-cta { max-width: 760px }
.mf-cta__titulo { margin-top: 18px }
.mf-cta__texto { margin: 16px 0 32px }
.mf-cta__acoes { display: flex; gap: 24px; align-items: center; flex-wrap: wrap }
.mf-microcopy {
  margin-top: 32px; font-size: 13px; line-height: 1.55; max-width: 560px;
  color: var(--mf-grafite-muted); border-left: 3px solid var(--mf-lima); padding-left: 12px;
}
</style>
