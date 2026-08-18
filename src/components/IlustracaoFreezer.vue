<script setup>
/**
 * Freezer adesivado com a marca — o ativo que a MarmiFitness instala no ponto.
 * É o "produto" que o dono de academia está avaliando, então ele aparece no hero
 * em vez de uma foto de banco. Desenho linear na mesma gramática da logo.
 */
</script>

<template>
  <svg class="mf-freezer" viewBox="0 0 420 340" role="img"
       aria-label="Freezer adesivado da MarmiFitness com marmitas empilhadas">
    <defs>
      <clipPath id="mf-vidro">
        <rect x="46" y="88" width="200" height="164" rx="8" />
      </clipPath>
    </defs>

    <g fill="none" stroke-linecap="round" stroke-linejoin="round">
      <!-- piso -->
      <path d="M14 300 H406" stroke="var(--mf-linha-neutra)" stroke-width="4" />

      <!-- corpo do freezer -->
      <rect x="30" y="40" width="232" height="260" rx="14" stroke="currentColor" stroke-width="6" />
      <!-- porta de vidro -->
      <rect x="46" y="88" width="200" height="164" rx="8" stroke="currentColor" stroke-width="4" opacity=".5" />

      <!-- prateleiras e marmitas empilhadas, recortadas pelo vidro -->
      <g clip-path="url(#mf-vidro)" stroke="currentColor" stroke-width="3.5" opacity=".85">
        <path d="M46 146 H246 M46 200 H246" opacity=".45" />
        <g>
          <rect x="62" y="112" width="52" height="30" rx="6" />
          <rect x="122" y="112" width="52" height="30" rx="6" />
          <rect x="182" y="112" width="52" height="30" rx="6" />
          <rect x="62" y="166" width="52" height="30" rx="6" />
          <rect x="122" y="166" width="52" height="30" rx="6" />
          <rect x="182" y="166" width="52" height="30" rx="6" />
          <rect x="62" y="220" width="52" height="30" rx="6" />
          <rect x="122" y="220" width="52" height="30" rx="6" />
        </g>
        <!-- tampas em lima: leitura de "produto da marca" à distância -->
        <g stroke="var(--mf-lima)" stroke-width="4">
          <path d="M68 120 h40 M128 120 h40 M188 120 h40" />
          <path d="M68 174 h40 M128 174 h40 M188 174 h40" />
          <path d="M68 228 h40 M128 228 h40" />
        </g>
      </g>

      <!-- adesivo da marca no topo: o próprio símbolo da marmita com o pulso,
           que é o que o cliente do parceiro enxerga de longe -->
      <rect x="46" y="52" width="200" height="28" rx="7" fill="var(--mf-grafite-profundo)" stroke="none" />
      <g transform="translate(62 57)">
        <path d="M9 15 V9 Q9 6 12 6 H21 Q24 6 24 9 V15" stroke="#FFFFFF" stroke-width="2.4" />
        <rect x="4" y="14" width="25" height="14" rx="4" stroke="#FFFFFF" stroke-width="2.6" />
        <path d="M0 22 H10 l3 -6 l3 11 l3 -5 h5" stroke="var(--mf-lima)" stroke-width="2.6" />
      </g>
      <path d="M100 64 h64" stroke="#FFFFFF" stroke-width="5.5" opacity=".92" />
      <path d="M100 74 h44" stroke="var(--mf-lima)" stroke-width="5.5" />

      <!-- puxador e pés -->
      <path d="M256 140 V186" stroke="currentColor" stroke-width="7" />
      <path d="M58 300 v-8 M234 300 v-8" stroke="currentColor" stroke-width="5" />

      <!-- etiqueta de apoio: reforça o argumento sem virar decoração -->
      <g transform="translate(292 120)">
        <rect x="0" y="0" width="112" height="84" rx="10" stroke="currentColor" stroke-width="4" />
        <path d="M16 26 h60" stroke="var(--mf-lima)" stroke-width="5" />
        <path d="M16 44 h80" stroke="currentColor" stroke-width="3.5" opacity=".55" />
        <path d="M16 60 h52" stroke="currentColor" stroke-width="3.5" opacity=".55" />
      </g>
      <path d="M262 162 H292" stroke="var(--mf-linha-neutra)" stroke-width="3.5" />
    </g>
  </svg>
</template>

<style scoped>
.mf-freezer { width: 100%; height: auto; display: block; color: var(--mf-grafite) }
.mf-faixa-escura .mf-freezer { color: #FFFFFF }
</style>
