<script setup>
import CosturaPulso from '@/components/CosturaPulso.vue'
import BlocoBeneficio from '@/components/BlocoBeneficio.vue'
import FaixaNumeros from '@/components/FaixaNumeros.vue'
import CarrosselPratos from '@/components/CarrosselPratos.vue'
import FotoFreezer from '@/components/FotoFreezer.vue'
import { beneficios, paraQuemE, passos, microcopyB2B } from '@/data/conteudo'
</script>

<template>
  <div>
    <!-- ===================== HERO (Direção 2) ===================== -->
    <section class="mf-hero mf-faixa-branca">
      <div class="mf-container mf-hero__grade">
        <div class="mf-hero__texto">
          <h1 class="mf-h1">
            Estoque de marmitas fit,<br>
            <span class="mf-grifo">ideal</span> para seu negócio.
          </h1>
          <p class="mf-corpo mf-hero__apoio">
            Levamos o freezer adesivado, reabastecemos periodicamente e cuidamos da
            divulgação. Você recebe por unidade vendida — sem investir em estoque.
          </p>
          <div class="mf-hero__ctas">
            <v-btn class="mf-btn mf-btn--primario" to="/seja-ponto-de-venda">
              Seja um ponto de venda
            </v-btn>
            <RouterLink class="mf-link" to="/modelo">Conhecer o modelo →</RouterLink>
          </div>
          <p class="mf-hero__microcopy">{{ microcopyB2B }}</p>
        </div>
        <div class="mf-hero__arte">
          <FotoFreezer />
        </div>
      </div>
    </section>

    <!-- a única costura animada da página: se desenha uma vez na carga -->
    <CosturaPulso de="branco" para="escuro" sentido="desce" animar />

    <section class="mf-faixa-escura mf-secao">
      <div class="mf-container">
        <BlocoBeneficio v-bind="beneficios[0]" />
      </div>
    </section>

    <CosturaPulso de="escuro" para="claro" sentido="sobe" />

    <section class="mf-faixa-clara mf-secao">
      <div class="mf-container">
        <BlocoBeneficio v-bind="beneficios[1]" />
      </div>
    </section>

    <CosturaPulso de="claro" para="escuro" sentido="desce" />

    <section class="mf-faixa-escura mf-secao">
      <div class="mf-container">
        <BlocoBeneficio v-bind="beneficios[2]" />
      </div>
    </section>

    <CosturaPulso de="escuro" para="claro" sentido="sobe" />

    <!-- ============ O QUE GIRA NO FREEZER ============ -->
    <section class="mf-faixa-clara mf-vitrine">
      <div class="mf-container">
        <span class="mf-label">O que gira no freezer</span>
        <h2 class="mf-h2 mf-vitrine__titulo">O mix que o seu público já procura</h2>
        <span class="mf-tick mf-vitrine__tick" />
      </div>
      <CarrosselPratos class="mf-vitrine__esteira" />
      <div class="mf-container">
        <RouterLink class="mf-link" to="/linha">Ver a linha completa →</RouterLink>
      </div>
    </section>

    <!-- ===================== NÚMEROS ===================== -->
    <FaixaNumeros />

    <!-- ===================== PARA QUEM É ===================== -->
    <section class="mf-faixa-branca mf-secao">
      <div class="mf-container">
        <span class="mf-label">Para quem serve</span>
        <h2 class="mf-h2 mf-titulo-sec">Onde o freezer já se paga</h2>
        <span class="mf-tick mf-titulo-tick" />
        <div class="mf-publicos">
          <article
            v-for="(p, i) in paraQuemE"
            :key="p.titulo"
            class="mf-publico"
            v-revelar="{ atraso: i * 80 }"
          >
            <h3 class="mf-h3">{{ p.titulo }}</h3>
            <p class="mf-corpo">{{ p.descricao }}</p>
          </article>
        </div>
      </div>
    </section>

    <CosturaPulso de="branco" para="claro" sentido="sobe" />

    <!-- ===================== COMO FUNCIONA ===================== -->
    <section class="mf-faixa-clara mf-secao">
      <div class="mf-container">
        <span class="mf-label">Como funciona</span>
        <h2 class="mf-h2 mf-titulo-sec">Do cadastro à primeira venda, em três passos</h2>
        <span class="mf-tick mf-titulo-tick" />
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

    <CosturaPulso de="claro" para="escuro" sentido="desce" />

    <!-- ===================== CTA FINAL ===================== -->
    <section class="mf-faixa-escura mf-secao mf-cta">
      <div class="mf-container mf-cta__interno">
        <span class="mf-tick" />
        <h2 class="mf-h2 mf-cta__titulo">Quero um ponto MarmiFitness</h2>
        <p class="mf-corpo mf-cta__texto">
          Envie os dados do seu estabelecimento. Avaliamos o fluxo de público e o espaço,
          e retornamos com a proposta de parceria.
        </p>
        <v-btn class="mf-btn mf-btn--primario" to="/seja-ponto-de-venda" size="large">
          Seja um ponto de venda
        </v-btn>
      </div>
    </section>
  </div>
</template>

<style scoped>
/* ---------- hero ---------- */
.mf-hero { padding: 48px 0 64px }
@media (min-width: 768px) { .mf-hero { padding: 64px 0 80px } }
.mf-hero__grade { display: grid; gap: 40px; grid-template-columns: 1fr; align-items: center }
@media (min-width: 900px) { .mf-hero__grade { grid-template-columns: 1.05fr 1fr; gap: 56px } }
.mf-hero__apoio { max-width: 520px; margin-top: 24px }
.mf-hero__ctas { display: flex; gap: 24px; align-items: center; flex-wrap: wrap; margin-top: 32px }
.mf-hero__microcopy {
  margin-top: 28px; font-size: 13px; line-height: 1.55; max-width: 480px;
  color: var(--mf-grafite-muted); border-left: 3px solid var(--mf-lima); padding-left: 12px;
}
.mf-hero__arte { max-width: 540px; width: 100%; justify-self: center }

/* entrada do hero: um respiro coreografado, não micro-animação espalhada */
.mf-hero__texto > * { animation: mf-sobe 620ms cubic-bezier(.22,.7,.3,1) backwards }
.mf-hero__texto > *:nth-child(1) { animation-delay: 60ms }
.mf-hero__texto > *:nth-child(2) { animation-delay: 140ms }
.mf-hero__texto > *:nth-child(3) { animation-delay: 220ms }
.mf-hero__texto > *:nth-child(4) { animation-delay: 300ms }
.mf-hero__arte { animation: mf-sobe 700ms cubic-bezier(.22,.7,.3,1) 200ms backwards }
@keyframes mf-sobe { from { opacity: 0; transform: translateY(16px) } to { opacity: 1; transform: none } }
@media (prefers-reduced-motion: reduce) {
  .mf-hero__texto > *, .mf-hero__arte { animation: none }
}

/* ---------- vitrine em esteira ---------- */
.mf-vitrine { padding: 56px 0 48px }
@media (min-width: 768px) { .mf-vitrine { padding: 64px 0 56px } }
.mf-vitrine__titulo { margin-top: 12px }
.mf-vitrine__tick { margin-top: 16px }
/* a esteira é full-bleed: cortada pelo container ela perderia o efeito de continuidade */
.mf-vitrine__esteira { margin: 36px 0 32px }

/* ---------- títulos de seção ---------- */
.mf-titulo-sec { margin-top: 12px }
.mf-titulo-tick { margin-top: 16px }

/* ---------- para quem é ---------- */
.mf-publicos {
  display: grid; gap: 1px; margin-top: 40px;
  background: var(--mf-linha-neutra);
  border: 1px solid var(--mf-linha-neutra); border-radius: 8px; overflow: hidden;
  grid-template-columns: 1fr;
}
@media (min-width: 640px) { .mf-publicos { grid-template-columns: repeat(2, minmax(0, 1fr)) } }
@media (min-width: 1000px) { .mf-publicos { grid-template-columns: repeat(5, minmax(0, 1fr)) } }
.mf-publico { background: var(--mf-branco); padding: 24px 20px; transition: background-color .2s }
.mf-publico:hover { background: var(--mf-neutro-claro) }
.mf-publico .mf-corpo { margin-top: 8px; font-size: 15px }

/* ---------- passos ---------- */
.mf-passos { list-style: none; padding: 0; margin: 40px 0 0; display: grid; gap: 28px }
@media (min-width: 900px) { .mf-passos { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 40px } }
.mf-passo { display: flex; gap: 18px; align-items: flex-start }
.mf-passo__num {
  font-family: var(--mf-mono); font-weight: 700; font-size: 30px; line-height: 1;
  color: var(--mf-lima-texto); flex: 0 0 auto;
}
.mf-passo__texto { margin-top: 8px }

/* ---------- cta final ---------- */
.mf-cta__interno { max-width: 720px }
.mf-cta__titulo { margin-top: 18px }
.mf-cta__texto { margin: 16px 0 32px }
</style>
