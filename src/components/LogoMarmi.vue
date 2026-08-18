<script setup>
import { computed } from 'vue'

/**
 * Símbolo vetorial + wordmark. O arquivo original da marca (.svg) é um PNG
 * embutido em base64 — não escala e não permite animar o pulso; por isso o
 * símbolo foi redesenhado como path de verdade.
 */
const props = defineProps({
  tema: { type: String, default: 'claro' },   // 'claro' = sobre fundo claro
  altura: { type: Number, default: 44 },
  animarPulso: { type: Boolean, default: false }
})

// sobre fundo escuro o contorno grafite some; sobre fundo claro o lima puro no
// wordmark mede 1,98:1 e fica ilegível em tamanho de navbar
const corEstrutura = computed(() => (props.tema === 'escuro' ? '#FFFFFF' : '#212C3A'))
const corMarmi = computed(() => (props.tema === 'escuro' ? '#FFFFFF' : '#212C3A'))
const corFitness = computed(() => (props.tema === 'escuro' ? '#80CC28' : '#4A7A18'))
</script>

<template>
  <span class="mf-logo">
    <svg
      class="mf-logo__simbolo"
      :style="{ height: altura + 'px', width: (altura * 1.05) + 'px' }"
      viewBox="0 0 440 420"
      role="img"
      aria-label="MarmiFitness"
    >
      <g fill="none" stroke-linecap="round" stroke-linejoin="round">
        <path
          d="M 112 196 L 112 166 Q 112 152 126 152 L 190 152 Q 204 152 204 166 L 204 196"
          :stroke="corEstrutura" stroke-width="17"
        />
        <rect x="32" y="192" width="292" height="182" rx="44" :stroke="corEstrutura" stroke-width="20" />
        <path
          class="mf-logo__pulso"
          :class="{ 'mf-logo__pulso--anima': animarPulso }"
          d="M 0 276 L 128 276 L 152 232 L 168 276 L 190 342 L 214 150 C 214 114 197 106 195 80 C 193 54 205 42 217 30"
          stroke="#80CC28" stroke-width="18"
        />
        <path
          d="M 268 158 C 283 140 280 124 268 114 C 259 106 263 90 273 80"
          stroke="#80CC28" stroke-width="14"
        />
      </g>
    </svg>
    <span class="mf-logo__wordmark" :style="{ fontSize: (altura * 0.41) + 'px' }">
      <span :style="{ color: corMarmi }">MARMI</span>
      <span :style="{ color: corFitness }">FITNESS</span>
    </span>
  </span>
</template>

<style scoped>
.mf-logo { display: inline-flex; align-items: center; gap: 12px; text-decoration: none }
.mf-logo__simbolo { flex: 0 0 auto }
.mf-logo__wordmark {
  display: flex; flex-direction: column;
  font-family: var(--mf-display);
  font-weight: 900; font-style: italic;
  line-height: .92; letter-spacing: -.01em;
}
/* o pulso se desenhando: assinatura da marca em movimento, uma vez só */
.mf-logo__pulso--anima {
  stroke-dasharray: 620;
  stroke-dashoffset: 620;
  animation: mf-logo-desenha 900ms cubic-bezier(.3,.7,.3,1) .2s forwards;
}
@keyframes mf-logo-desenha { to { stroke-dashoffset: 0 } }
@media (prefers-reduced-motion: reduce) {
  .mf-logo__pulso--anima { animation: none; stroke-dashoffset: 0 }
}
</style>
