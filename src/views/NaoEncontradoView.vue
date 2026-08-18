<script setup>
import CosturaPulso from '@/components/CosturaPulso.vue'
</script>

<template>
  <div>
    <section class="mf-faixa-branca mf-secao mf-404">
      <div class="mf-container mf-404__interno">
        <span class="mf-label">Erro 404</span>
        <h1 class="mf-h1 mf-404__titulo">Essa página saiu do <span class="mf-grifo">cardápio</span>.</h1>
        <span class="mf-tick mf-404__tick" />
        <p class="mf-corpo mf-404__texto">
          O endereço não existe ou foi movido. Use os atalhos abaixo para continuar.
        </p>
        <div class="mf-404__acoes">
          <v-btn class="mf-btn mf-btn--primario" to="/">Voltar para o início</v-btn>
          <RouterLink class="mf-link" to="/seja-ponto-de-venda">Seja um ponto de venda →</RouterLink>
        </div>
      </div>
    </section>
    <CosturaPulso de="branco" para="escuro" sentido="desce" animar />
    <div class="mf-faixa-escura mf-404__rodape" />
  </div>
</template>

<style scoped>
.mf-404 { padding: 72px 0 88px }
.mf-404__interno { max-width: 700px }
.mf-404__titulo { margin-top: 12px }
.mf-404__tick { margin: 20px 0 }
.mf-404__texto { margin-bottom: 32px }
.mf-404__acoes { display: flex; gap: 24px; align-items: center; flex-wrap: wrap }
.mf-404__rodape { height: 80px }
</style>
