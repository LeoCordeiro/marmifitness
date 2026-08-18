<script setup>
import { computed, onMounted, onBeforeUnmount, ref } from 'vue'

/**
 * Costura entre faixas: corte diagonal + a linha de pulso da marca correndo em cima.
 *
 * Duas decisões que não devem ser revertidas:
 * 1. O corte é um <polygon> dentro do SVG, NUNCA clip-path — clip-path quebra o
 *    disparo do IntersectionObserver usado no scroll-reveal da página.
 * 2. Os vértices do batimento são CALCULADOS sobre a reta da diagonal. Estimar as
 *    coordenadas deixa um degrau de poucos pixels que o stroke-linejoin não fecha.
 */
const props = defineProps({
  de: { type: String, default: 'branco' },      // cor da seção de cima
  para: { type: String, default: 'escuro' },    // cor da seção de baixo
  sentido: { type: String, default: 'desce' },  // 'desce' | 'sobe' | 'reto'
  animar: { type: Boolean, default: false }     // só a primeira costura da página
})

const CORES = { branco: '#FFFFFF', claro: '#F1F4F6', escuro: '#161F2B' }
const L = 1200, A = 90            // viewBox
const ALTO = 85, BAIXO = 45       // extremos da diagonal
const RETO = 58

const pontas = computed(() => {
  if (props.sentido === 'sobe') return [BAIXO, ALTO]
  if (props.sentido === 'reto') return [RETO, RETO]
  return [ALTO, BAIXO]
})

/** batimentos: [x inicial, largura, altura do pico, profundidade do vale] */
const BATIMENTOS = [[392, 48, 30, 14], [692, 48, 34, 16]]

const dPulso = computed(() => {
  const [y0, y1] = pontas.value
  const m = (y1 - y0) / L
  const f = (x) => y0 + m * x
  const d = [`M0 ${y0}`]
  for (const [xi, larg, alto, fundo] of BATIMENTOS) {
    const a = xi, b = xi + larg * 0.3, c = xi + larg * 0.7, e = xi + larg
    d.push(`L${a.toFixed(2)} ${f(a).toFixed(2)}`)
    d.push(`L${b.toFixed(2)} ${(f(b) - alto).toFixed(2)}`)
    d.push(`L${c.toFixed(2)} ${(f(c) + fundo).toFixed(2)}`)
    d.push(`L${e.toFixed(2)} ${f(e).toFixed(2)}`)
  }
  d.push(`L${L} ${y1}`)
  return d.join(' ')
})

const pontosPoly = computed(() => {
  const [y0, y1] = pontas.value
  return `0,0 ${L},0 ${L},${y1} 0,${y0}`
})

const corDe = computed(() => CORES[props.de] ?? CORES.branco)
const corPara = computed(() => CORES[props.para] ?? CORES.escuro)

/* ---- comprimento do traço para a animação de desenho ----
   vector-effect="non-scaling-stroke" faz o dash ser contado em pixels de TELA.
   Como o SVG usa preserveAspectRatio="none", cada eixo tem escala própria e
   getTotalLength() (que mede no viewBox) não serve: um valor fixo faz o traço
   morrer antes da borda em telas largas. Somamos os segmentos já escalados. */
const svgEl = ref(null)
const pathEl = ref(null)
const traco = ref(2000)

function medir() {
  const svg = svgEl.value, p = pathEl.value
  if (!svg || !p) return
  const r = svg.getBoundingClientRect()
  if (!r.width) return
  const sx = r.width / L, sy = r.height / A
  const n = dPulso.value.match(/-?[\d.]+/g).map(Number)
  let total = 0
  for (let i = 2; i < n.length; i += 2) {
    const dx = (n[i] - n[i - 2]) * sx
    const dy = (n[i + 1] - n[i - 1]) * sy
    total += Math.hypot(dx, dy)
  }
  traco.value = Math.ceil(total) + 2 // folga para o linecap round
}

onMounted(() => {
  if (!props.animar) return
  medir()
  window.addEventListener('resize', medir)
})
onBeforeUnmount(() => window.removeEventListener('resize', medir))
</script>

<template>
  <div class="mf-costura" :style="{ background: corPara }" aria-hidden="true">
    <svg ref="svgEl" :viewBox="`0 0 ${L} ${A}`" preserveAspectRatio="none">
      <polygon :points="pontosPoly" :fill="corDe" />
      <path
        ref="pathEl"
        class="mf-costura__pulso"
        :class="{ 'mf-costura__pulso--anima': animar }"
        :d="dPulso"
        :style="animar ? { strokeDasharray: traco, '--mf-traco': traco } : null"
      />
    </svg>
  </div>
</template>

<style scoped>
.mf-costura { position: relative; line-height: 0 }
.mf-costura svg { display: block; width: 100%; height: 56px }
@media (min-width: 768px) { .mf-costura svg { height: 88px } }
.mf-costura__pulso {
  fill: none;
  stroke: var(--mf-lima);
  stroke-width: 4;
  stroke-linecap: round;
  stroke-linejoin: round;
  vector-effect: non-scaling-stroke;
}
.mf-costura__pulso--anima {
  stroke-dashoffset: var(--mf-traco, 2000);
  animation: mf-desenha 900ms ease-out 0.45s forwards;
}
@keyframes mf-desenha { to { stroke-dashoffset: 0 } }
@media (prefers-reduced-motion: reduce) {
  .mf-costura__pulso--anima { animation: none; stroke-dashoffset: 0 }
}
</style>
