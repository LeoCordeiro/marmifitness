<script setup>
import { ref, computed, onMounted, onBeforeUnmount, nextTick } from 'vue'
import { categoriasLinha } from '@/data/conteudo'

/**
 * Esteira contínua com as fotos da linha.
 *
 * O movimento é animação CSS: a pista anda exatamente a largura de UMA cópia da
 * lista e recomeça, então o quadro final coincide com o inicial e o loop não tem
 * emenda.
 *
 * O número de cópias é calculado a partir da largura da tela, e não fixo em duas:
 * com duas cópias, no fim do ciclo resta apenas uma à direita — em qualquer
 * monitor mais largo que essa cópia (aqui, ~1680px) abria um vão em branco no fim
 * da esteira. São necessárias cópias suficientes para preencher a viewport MAIS
 * uma inteira para consumir durante o ciclo.
 */
const VELOCIDADE = 34          // px por segundo, constante em qualquer largura
const MIN_COPIAS = 3

const pista = ref(null)
const copias = ref(MIN_COPIAS)
const larguraCopia = ref(0)
let observadorTamanho = null

const estilo = computed(() => ({
  '--mf-copia': larguraCopia.value ? `${larguraCopia.value}px` : '0px',
  '--mf-duracao': larguraCopia.value ? `${(larguraCopia.value / VELOCIDADE).toFixed(1)}s` : '48s'
}))

function medir() {
  const el = pista.value
  if (!el || !el.children.length) return
  const item = el.children[0]
  const cs = getComputedStyle(item)
  const larguraItem = item.getBoundingClientRect().width + parseFloat(cs.marginRight || 0)
  const uma = larguraItem * categoriasLinha.length
  if (!uma) return
  larguraCopia.value = uma
  // uma cópia é consumida pela animação; o resto precisa cobrir a tela inteira
  copias.value = Math.max(MIN_COPIAS, Math.ceil(window.innerWidth / uma) + 1)
}

onMounted(async () => {
  await nextTick()
  medir()
  if ('ResizeObserver' in window) {
    observadorTamanho = new ResizeObserver(medir)
    observadorTamanho.observe(document.body)
  } else {
    window.addEventListener('resize', medir)
  }
})

onBeforeUnmount(() => {
  observadorTamanho?.disconnect()
  window.removeEventListener('resize', medir)
})
</script>

<template>
  <div class="mf-esteira" aria-label="Fotos da linha de marmitas">
    <div ref="pista" class="mf-esteira__pista" :style="estilo">
      <template v-for="n in copias" :key="'copia-' + n">
        <!-- sem loading="lazy": em faixa que se move a imagem só começaria a
             carregar ao entrar no quadro, e o card entra em branco. Todas as
             cópias apontam para a mesma URL, então cada foto é baixada uma vez. -->
        <figure
          v-for="c in categoriasLinha"
          :key="c.id + '-' + n"
          class="mf-esteira__item"
          :aria-hidden="n > 1 ? 'true' : undefined"
        >
          <img :src="c.foto" :alt="n === 1 ? c.alt : ''" width="760" height="760" decoding="async">
          <figcaption>{{ c.nome }}</figcaption>
        </figure>
      </template>
    </div>
  </div>
</template>

<style scoped>
.mf-esteira {
  position: relative;
  overflow: hidden;
  padding: 8px 0 4px;
  /* as pontas somem no fundo em vez de cortar a foto numa régua dura */
  -webkit-mask-image: linear-gradient(90deg, transparent, #000 7%, #000 93%, transparent);
  mask-image: linear-gradient(90deg, transparent, #000 7%, #000 93%, transparent);
}
.mf-esteira__pista {
  display: flex;
  width: max-content;
  will-change: transform;
  animation: mf-esteira var(--mf-duracao, 48s) linear infinite;
}
/* anda exatamente uma cópia, em px medidos do DOM. Percentual não serve: ele é
   relativo à pista inteira, que muda de tamanho junto com o número de cópias. */
@keyframes mf-esteira {
  from { transform: translate3d(0, 0, 0) }
  to   { transform: translate3d(calc(-1 * var(--mf-copia)), 0, 0) }
}

.mf-esteira__item {
  /* o espaçamento vai na margem, não em `gap`: com gap a largura de uma cópia
     não fecha (n itens têm n-1 gaps) e o loop salta alguns pixels por volta */
  margin: 0 20px 0 0;
  flex: 0 0 auto;
  width: 200px;
  background: var(--mf-branco);
  border: 1px solid var(--mf-linha-neutra);
  border-radius: 10px;
  overflow: hidden;
}
@media (min-width: 768px) { .mf-esteira__item { width: 260px } }
.mf-esteira__item img {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 1 / 1;
  object-fit: cover;
}
.mf-esteira__item figcaption {
  font-family: var(--mf-mono);
  font-weight: 600;
  font-size: 11px;
  letter-spacing: .12em;
  text-transform: uppercase;
  color: var(--mf-grafite-muted);
  padding: 12px 14px;
  border-top: 1px solid var(--mf-linha-neutra);
}

/* sem movimento: vira faixa rolável na mão, sem perder conteúdo */
@media (prefers-reduced-motion: reduce) {
  .mf-esteira { overflow-x: auto; -webkit-mask-image: none; mask-image: none }
  .mf-esteira__pista { animation: none }
}
</style>
