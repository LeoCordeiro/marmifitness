<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import LogoMarmi from './LogoMarmi.vue'

const menuAberto = ref(false)
const rota = useRoute()

const links = [
  { nome: 'O modelo', para: '/modelo' },
  { nome: 'A linha', para: '/linha' },
  { nome: 'White label', para: '/white-label' },
  { nome: 'Contato', para: '/contato' }
]

watch(() => rota.fullPath, () => { menuAberto.value = false })
</script>

<template>
  <header class="mf-cabecalho">
    <div class="mf-container mf-cabecalho__linha">
      <RouterLink to="/" class="mf-cabecalho__logo" aria-label="MarmiFitness, ir para a página inicial">
        <LogoMarmi :altura="44" tema="claro" animar-pulso />
      </RouterLink>

      <nav class="mf-cabecalho__nav" aria-label="Navegação principal">
        <RouterLink v-for="l in links" :key="l.para" :to="l.para" class="mf-cabecalho__link">
          {{ l.nome }}
        </RouterLink>
        <!-- o CTA é <v-btn>, não link do menu: se herdasse a cor do link perderia
             o contraste calculado do botão -->
        <v-btn class="mf-btn mf-btn--primario mf-cabecalho__cta" to="/seja-ponto-de-venda">
          Seja um ponto de venda
        </v-btn>
      </nav>

      <v-btn
        class="mf-cabecalho__menu"
        icon="mdi-menu"
        variant="text"
        :aria-expanded="menuAberto"
        aria-label="Abrir menu"
        @click="menuAberto = true"
      />
    </div>

    <v-navigation-drawer v-model="menuAberto" location="right" temporary width="300">
      <div class="mf-drawer">
        <RouterLink v-for="l in links" :key="l.para" :to="l.para" class="mf-drawer__link">
          {{ l.nome }}
        </RouterLink>
        <v-btn class="mf-btn mf-btn--primario mf-drawer__cta" block to="/seja-ponto-de-venda">
          Seja um ponto de venda
        </v-btn>
      </div>
    </v-navigation-drawer>
  </header>
</template>

<style scoped>
.mf-cabecalho {
  background: var(--mf-branco);
  border-bottom: 1px solid var(--mf-linha-neutra);
  position: sticky; top: 0; z-index: 20;
}
.mf-cabecalho__linha {
  display: flex; align-items: center; justify-content: space-between;
  gap: 24px; padding-top: 14px; padding-bottom: 14px;
}
.mf-cabecalho__logo { text-decoration: none; display: inline-flex }
.mf-cabecalho__nav { display: none; align-items: center; gap: 28px }
.mf-cabecalho__link {
  font-size: 15px; font-weight: 600; text-decoration: none;
  color: var(--mf-grafite); transition: color .2s;
}
.mf-cabecalho__link:hover,
.mf-cabecalho__link.router-link-active { color: var(--mf-lima-texto) }
.mf-cabecalho__cta.v-btn { height: 44px; padding: 0 22px; font-size: 14px }
.mf-cabecalho__menu { color: var(--mf-grafite) }

@media (min-width: 1000px) {
  .mf-cabecalho__nav { display: flex }
  .mf-cabecalho__menu { display: none }
}

.mf-drawer { padding: 24px; display: flex; flex-direction: column; gap: 4px }
.mf-drawer__link {
  font-size: 17px; font-weight: 600; text-decoration: none;
  color: var(--mf-grafite); padding: 14px 0;
  border-bottom: 1px solid var(--mf-linha-neutra);
}
.mf-drawer__link.router-link-active { color: var(--mf-lima-texto) }
.mf-drawer__cta { margin-top: 20px }
</style>
