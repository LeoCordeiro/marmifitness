<script setup>
defineProps({
  label: String,
  titulo: String,
  grifo: String,       // palavra que recebe o itálico lima — itálico com escassez
  chamada: String
})
</script>

<template>
  <section class="mf-topo mf-faixa-branca">
    <div class="mf-container mf-topo__interno">
      <span class="mf-label">{{ label }}</span>
      <!-- o espaço entra na própria interpolação. Espaço entre tags é colapsado
           pelo compilador do Vue, e resolver por margin no CSS conserta só o
           visual: o texto copiado e o leitor de tela continuavam lendo
           "freezergirar" -->
      <h1 class="mf-h1 mf-topo__titulo">
        {{ titulo }}<span v-if="grifo" class="mf-grifo">{{ ' ' + grifo }}</span>
      </h1>
      <span class="mf-tick mf-topo__tick" />
      <p v-if="chamada" class="mf-corpo mf-topo__chamada">{{ chamada }}</p>
    </div>
  </section>
</template>

<style scoped>
.mf-topo { padding: 48px 0 56px }
@media (min-width: 768px) { .mf-topo { padding: 64px 0 72px } }
.mf-topo__interno { max-width: 900px }
.mf-topo__titulo { margin-top: 12px }
.mf-topo__tick { margin-top: 20px }
.mf-topo__chamada { margin-top: 22px; max-width: 640px }
.mf-topo__interno > * { animation: mf-sobe 560ms cubic-bezier(.22,.7,.3,1) backwards }
.mf-topo__interno > *:nth-child(1) { animation-delay: 40ms }
.mf-topo__interno > *:nth-child(2) { animation-delay: 110ms }
.mf-topo__interno > *:nth-child(3) { animation-delay: 180ms }
.mf-topo__interno > *:nth-child(4) { animation-delay: 240ms }
@keyframes mf-sobe { from { opacity: 0; transform: translateY(14px) } to { opacity: 1; transform: none } }
@media (prefers-reduced-motion: reduce) { .mf-topo__interno > * { animation: none } }
</style>
