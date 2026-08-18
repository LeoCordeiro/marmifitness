<script setup>
defineProps({ nome: { type: String, required: true } })
</script>

<template>
  <svg class="mf-icone" viewBox="0 0 48 48" fill="none" stroke="currentColor"
       stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <!-- freezer adesivado: o ativo que a MarmiFitness coloca no ponto -->
    <template v-if="nome === 'freezer'">
      <rect x="8" y="8" width="32" height="34" rx="5" />
      <path d="M8 21h32" />
      <path d="M14 15v-2" />
      <path d="M14 30v4" />
      <path d="M27 33h9" stroke="var(--mf-lima)" />
    </template>
    <!-- ciclo de reposição -->
    <template v-else-if="nome === 'ciclo'">
      <path d="M41 24a17 17 0 1 1-5-12" />
      <path d="M41 6v10H31" />
      <path d="M17 24l5 5 9-10" stroke="var(--mf-lima)" />
    </template>
    <!-- margem por unidade -->
    <template v-else>
      <path d="M7 34l11-11 7 7 15-16" />
      <path d="M40 14h-9" />
      <path d="M40 14v9" />
      <path d="M7 41h34" stroke="var(--mf-lima)" />
    </template>
  </svg>
</template>

<style scoped>
.mf-icone { width: 52px; height: 52px; color: var(--mf-lima-texto); flex: 0 0 auto }
.mf-faixa-escura .mf-icone { color: var(--mf-lima) }
@media (min-width: 768px) { .mf-icone { width: 64px; height: 64px } }
</style>
