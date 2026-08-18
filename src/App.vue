<script setup>
import CabecalhoSite from './components/CabecalhoSite.vue'
import RodapeSite from './components/RodapeSite.vue'
</script>

<template>
  <v-app>
    <a class="mf-pular" href="#conteudo">Pular para o conteúdo</a>
    <CabecalhoSite />
    <v-main>
      <main id="conteudo">
        <!-- sem mode="out-in": out-in trava a navegação em cliques rápidos -->
        <RouterView v-slot="{ Component }">
          <Transition name="mf-rota">
            <component :is="Component" />
          </Transition>
        </RouterView>
      </main>
    </v-main>
    <RodapeSite />
  </v-app>
</template>

<style>
/* o v-main do Vuetify aplica padding-top calculado pelo layout; aqui o cabeçalho
   é sticky e já ocupa espaço no fluxo, então o padding extra criaria um vão */
.v-main { --v-layout-top: 0px !important; padding-top: 0 !important }
</style>
