<script setup>
import CabecalhoPagina from '@/components/CabecalhoPagina.vue'
import CosturaPulso from '@/components/CosturaPulso.vue'
import FaixaNumeros from '@/components/FaixaNumeros.vue'
import IlustracaoFreezer from '@/components/IlustracaoFreezer.vue'
import { passos, responsabilidades, perfilIdeal, microcopyB2B } from '@/data/conteudo'
</script>

<template>
  <div>
    <CabecalhoPagina
      label="O modelo de parceria"
      titulo="Consignação: o estoque é nosso, a venda é"
      grifo="sua"
      chamada="Seu estabelecimento não compra mercadoria. Instalamos o freezer adesivado, abastecemos, repomos e acertamos por unidade vendida."
    />

    <CosturaPulso de="branco" para="escuro" sentido="desce" animar />

    <!-- ciclo da operação -->
    <section class="mf-faixa-escura mf-secao">
      <div class="mf-container">
        <span class="mf-label">O ciclo</span>
        <h2 class="mf-h2 mf-tit">Como a operação roda</h2>
        <span class="mf-tick mf-tick-tit" />
        <ol class="mf-passos">
          <li v-for="(p, i) in passos" :key="p.numero" class="mf-passo" v-revelar="{ atraso: i * 90 }">
            <span class="mf-passo__num">{{ p.numero }}</span>
            <div>
              <h3 class="mf-h3">{{ p.titulo }}</h3>
              <p class="mf-corpo mf-passo__texto">{{ p.texto }}</p>
            </div>
          </li>
        </ol>
      </div>
    </section>

    <CosturaPulso de="escuro" para="claro" sentido="sobe" />

    <!-- quem faz o quê -->
    <section class="mf-faixa-clara mf-secao">
      <div class="mf-container">
        <span class="mf-label">Divisão de responsabilidades</span>
        <h2 class="mf-h2 mf-tit">Quem faz o quê</h2>
        <span class="mf-tick mf-tick-tit" />
        <div class="mf-resp">
          <article
            v-for="(r, i) in responsabilidades"
            :key="r.parte"
            class="mf-resp__col"
            :class="{ 'mf-resp__col--nossa': i === 0 }"
            v-revelar="{ atraso: i * 100 }"
          >
            <h3 class="mf-h3">{{ r.parte }}</h3>
            <ul class="mf-resp__lista">
              <li v-for="item in r.itens" :key="item">
                <svg viewBox="0 0 20 20" class="mf-resp__marca" aria-hidden="true">
                  <path d="M3 11l4 4 10-11" fill="none" stroke="currentColor"
                        stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
                <span>{{ item }}</span>
              </li>
            </ul>
          </article>
        </div>
      </div>
    </section>

    <FaixaNumeros />

    <!-- perfil ideal -->
    <section class="mf-faixa-branca mf-secao">
      <div class="mf-container">
        <span class="mf-label">Perfil de estabelecimento</span>
        <h2 class="mf-h2 mf-tit">Onde o modelo funciona melhor</h2>
        <span class="mf-tick mf-tick-tit" />
        <div class="mf-perfil-grade">
          <div class="mf-perfil">
            <article v-for="(p, i) in perfilIdeal" :key="p.titulo" v-revelar="{ atraso: i * 80 }">
              <h3 class="mf-h3">{{ p.titulo }}</h3>
              <p class="mf-corpo mf-perfil__texto">{{ p.texto }}</p>
            </article>
          </div>
          <!-- aqui o desenho esquemático explica melhor que a foto: mostra o
               ativo, o estoque e a etiqueta como partes do arranjo -->
          <div class="mf-perfil__arte" v-revelar="{ atraso: 160 }">
            <IlustracaoFreezer />
          </div>
        </div>
        <p class="mf-microcopy">{{ microcopyB2B }}</p>
        <p class="mf-corpo mf-remissiva">
          As regras completas da consignação — propriedade do estoque, reposição, acerto e
          encerramento — estão na
          <RouterLink class="mf-link" to="/politica-de-consignacao">política de consignação</RouterLink>.
        </p>
      </div>
    </section>

    <CosturaPulso de="branco" para="escuro" sentido="desce" />

    <section class="mf-faixa-escura mf-secao">
      <div class="mf-container mf-cta">
        <span class="mf-tick" />
        <h2 class="mf-h2 mf-cta__titulo">Seu ponto tem o perfil?</h2>
        <p class="mf-corpo mf-cta__texto">
          Envie os dados do estabelecimento e avaliamos a instalação do freezer.
        </p>
        <v-btn class="mf-btn mf-btn--primario" to="/seja-ponto-de-venda" size="large">
          Seja um ponto de venda
        </v-btn>
      </div>
    </section>
  </div>
</template>

<style scoped>
.mf-tit { margin-top: 12px }
.mf-tick-tit { margin-top: 16px }

.mf-passos { list-style: none; padding: 0; margin: 40px 0 0; display: grid; gap: 28px }
@media (min-width: 900px) { .mf-passos { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 40px } }
.mf-passo { display: flex; gap: 18px; align-items: flex-start }
.mf-passo__num { font-family: var(--mf-mono); font-weight: 700; font-size: 30px; line-height: 1; color: var(--mf-lima); flex: 0 0 auto }
.mf-passo__texto { margin-top: 8px }

.mf-resp { display: grid; gap: 24px; margin-top: 40px; grid-template-columns: 1fr }
@media (min-width: 820px) { .mf-resp { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 32px } }
.mf-resp__col { background: var(--mf-branco); border: 1px solid var(--mf-linha-neutra); border-radius: 8px; padding: 28px }
.mf-resp__col--nossa { border-top: 3px solid var(--mf-lima) }
.mf-resp__lista { list-style: none; padding: 0; margin: 18px 0 0 }
.mf-resp__lista li { display: flex; gap: 10px; align-items: flex-start; margin-bottom: 12px; color: var(--mf-grafite-muted); font-size: 16px }
.mf-resp__marca { width: 20px; height: 20px; flex: 0 0 auto; margin-top: 3px; color: var(--mf-lima-texto) }

.mf-perfil-grade { display: grid; gap: 40px; margin-top: 40px; grid-template-columns: 1fr; align-items: center }
@media (min-width: 980px) { .mf-perfil-grade { grid-template-columns: 1.5fr 1fr; gap: 56px } }
.mf-perfil { display: grid; gap: 32px; grid-template-columns: 1fr }
@media (min-width: 620px) { .mf-perfil { grid-template-columns: repeat(2, minmax(0, 1fr)) } }
@media (min-width: 980px) { .mf-perfil { grid-template-columns: 1fr } }
.mf-perfil__arte { max-width: 380px; width: 100%; justify-self: center }
.mf-perfil__texto { margin-top: 10px }
.mf-microcopy {
  margin-top: 40px; font-size: 13px; line-height: 1.55; max-width: 560px;
  color: var(--mf-grafite-muted); border-left: 3px solid var(--mf-lima); padding-left: 12px;
}

.mf-remissiva { margin-top: 20px; max-width: 620px }
.mf-cta { max-width: 720px }
.mf-cta__titulo { margin-top: 18px }
.mf-cta__texto { margin: 16px 0 32px }
</style>
