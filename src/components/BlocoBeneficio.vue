<script setup>
import IconeBeneficio from './IconeBeneficio.vue'

defineProps({
  label: String,
  titulo: String,
  texto: String,
  icone: String
})
</script>

<template>
  <div class="mf-beneficio" v-revelar>
    <span class="mf-label">{{ label }}</span>
    <div class="mf-beneficio__linha">
      <IconeBeneficio :nome="icone" class="mf-beneficio__icone" />
      <div>
        <span class="mf-tick mf-beneficio__tick" />
        <h3 class="mf-h3">{{ titulo }}</h3>
        <p class="mf-corpo mf-beneficio__texto">{{ texto }}</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.mf-beneficio__linha {
  display: flex; gap: 28px; align-items: flex-start;
  max-width: 900px; margin-top: 24px;
}
.mf-beneficio__tick { margin-bottom: 14px }
.mf-beneficio__texto { margin-top: 10px }
.mf-beneficio__icone { transition: transform .25s ease }
.mf-beneficio:hover .mf-beneficio__icone { transform: scale(1.1) rotate(-4deg) }
.mf-beneficio:hover .mf-beneficio__tick { animation: mf-varre 500ms ease-out }
@keyframes mf-varre { from { transform: scaleX(0); transform-origin: left } to { transform: scaleX(1); transform-origin: left } }
@media (prefers-reduced-motion: reduce) {
  .mf-beneficio__icone { transition: none }
  .mf-beneficio:hover .mf-beneficio__icone { transform: none }
  .mf-beneficio:hover .mf-beneficio__tick { animation: none }
}
</style>
