<script setup>
import { numeros } from '@/data/conteudo'

/**
 * A alternância clara/escura se repete aqui em escala menor, e o fio de pulso
 * costura os quatro blocos em cima e embaixo.
 */
</script>

<template>
  <div class="mf-numeros-bloco">
    <svg class="mf-fio" viewBox="0 0 1200 14" preserveAspectRatio="none" aria-hidden="true">
      <rect width="1200" height="14" fill="#161F2B" />
      <path d="M0 7 H280 l14 -6 l14 12 l14 -6 H600 l14 -7 l14 14 l14 -7 H1200"
            fill="none" stroke="#80CC28" stroke-width="3"
            stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke" />
    </svg>

    <section class="mf-numeros" aria-label="Números do modelo de parceria">
      <div
        v-for="(n, i) in numeros"
        :key="n.rotulo"
        class="mf-numeros__cel"
        :class="i % 2 === 0 ? 'mf-faixa-clara' : 'mf-faixa-escura'"
      >
        <!-- o valor final fica no HTML; a diretiva zera e conta só se o JS rodar -->
        <div class="mf-numero" v-contar="{ ate: n.valor, sufixo: n.sufixo, prefixo: n.prefixo }">
          {{ n.prefixo }}{{ n.valor }}{{ n.sufixo }}
        </div>
        <span class="mf-numeros__rotulo">{{ n.rotulo }}</span>
      </div>
    </section>

    <svg class="mf-fio" viewBox="0 0 1200 14" preserveAspectRatio="none" aria-hidden="true">
      <rect width="1200" height="14" fill="#161F2B" />
      <path d="M0 7 H280 l14 -6 l14 12 l14 -6 H600 l14 -7 l14 14 l14 -7 H1200"
            fill="none" stroke="#80CC28" stroke-width="3"
            stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke" />
    </svg>
  </div>
</template>

<style scoped>
.mf-fio { width: 100%; height: 14px; display: block }
.mf-numeros { display: grid; grid-template-columns: repeat(2, 1fr) }
@media (min-width: 768px) { .mf-numeros { grid-template-columns: repeat(4, 1fr) } }
/* centralizado: os blocos são full-bleed e não têm como acompanhar a margem do
   container em toda largura de tela */
.mf-numeros__cel { padding: 44px 24px; text-align: center }
.mf-numeros__rotulo {
  display: block; margin-top: 12px; line-height: 1.5;
  font-family: var(--mf-mono); font-weight: 600; font-size: 12px;
  letter-spacing: .12em; text-transform: uppercase;
}
.mf-faixa-escura .mf-numeros__rotulo { color: rgba(255,255,255,.7) }
.mf-faixa-clara .mf-numeros__rotulo { color: var(--mf-grafite-muted) }
</style>
