<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
// import (em vez de caminho em public/) para o Vite gerar a URL com hash e
// respeitar o `base` do build, em vez de assumir a raiz do domínio
import fotoFreezer from '@/assets/freezer-marmifitness.webp'

/**
 * Foto real do freezer adesivado, com o fundo recortado.
 *
 * A animação é uma só, coreografada: o produto entra subindo, um brilho varre o
 * vidro uma vez e depois fica só a flutuação lenta. O brilho usa a própria imagem
 * como `mask-image`, então a luz corre pela silhueta do freezer em vez de por um
 * retângulo — é o que separa o efeito de um "shine" genérico.
 */
const raiz = ref(null)
const deslocamento = ref(0)
let tickAgendado = false

const reduz = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

function aoRolar() {
  if (tickAgendado) return
  tickAgendado = true
  requestAnimationFrame(() => {
    tickAgendado = false
    const el = raiz.value
    if (!el) return
    const r = el.getBoundingClientRect()
    if (r.bottom < 0 || r.top > window.innerHeight) return
    // parallax discreto: o produto sobe um pouco mais devagar que a página
    const progresso = (window.innerHeight - r.top) / (window.innerHeight + r.height)
    deslocamento.value = (progresso - 0.5) * -26
  })
}

onMounted(() => {
  if (reduz()) return
  window.addEventListener('scroll', aoRolar, { passive: true })
  aoRolar()
})
onBeforeUnmount(() => window.removeEventListener('scroll', aoRolar))
</script>

<template>
  <div ref="raiz" class="mf-freezer" :style="{ '--mf-parallax': deslocamento + 'px' }">
    <div class="mf-freezer__halo" aria-hidden="true" />
    <div class="mf-freezer__flutua">
      <img
        class="mf-freezer__foto"
        :src="fotoFreezer"
        alt="Freezer adesivado da MarmiFitness instalado em um ponto de venda, abastecido com marmitas fit e bebidas"
        width="785"
        height="916"
        decoding="async"
      />
      <div class="mf-freezer__brilho" aria-hidden="true" />
    </div>
    <div class="mf-freezer__sombra" aria-hidden="true" />
  </div>
</template>

<style scoped>
.mf-freezer {
  position: relative;
  width: 100%;
  max-width: 520px;
  margin-inline: auto;
  transform: translateY(var(--mf-parallax, 0));
  will-change: transform;
}

/* halo: profundidade por trás do produto. Radial com opacidade real — gradiente
   tímido entre dois tons próximos lê como cor chapada. */
.mf-freezer__halo {
  position: absolute;
  /* inset lateral zerado: com valor negativo o halo estourava a largura da
     página em telas estreitas (14px de scroll horizontal na home). O alcance
     perdido volta pelo raio maior do gradiente. */
  inset: 4% 0 10% 0;
  background: radial-gradient(64% 54% at 52% 44%, rgba(128, 204, 40, .30), transparent 70%);
  filter: blur(6px);
  z-index: 0;
  animation: mf-halo 9s ease-in-out infinite;
}

.mf-freezer__flutua {
  position: relative;
  z-index: 1;
  animation:
    mf-entra 900ms cubic-bezier(.2, .7, .3, 1) 180ms backwards,
    mf-flutua 7s ease-in-out 1100ms infinite;
}

.mf-freezer__foto {
  display: block;
  width: 100%;
  height: auto;
  filter: drop-shadow(0 26px 34px rgba(22, 31, 43, .30));
}

/* o brilho corre pela silhueta do produto, não por um retângulo */
.mf-freezer__brilho {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: linear-gradient(
    104deg,
    transparent 38%,
    rgba(255, 255, 255, .05) 45%,
    rgba(255, 255, 255, .30) 50%,
    rgba(128, 204, 40, .16) 55%,
    transparent 62%
  );
  background-size: 260% 100%;
  background-position: 150% 0;
  -webkit-mask-image: url('../assets/freezer-marmifitness.webp');
  mask-image: url('../assets/freezer-marmifitness.webp');
  -webkit-mask-size: 100% 100%;
  mask-size: 100% 100%;
  -webkit-mask-repeat: no-repeat;
  mask-repeat: no-repeat;
  animation: mf-brilho 1400ms cubic-bezier(.4, 0, .2, 1) 1000ms 1 both;
}

/* sombra de contato no chão, respirando junto com a flutuação */
.mf-freezer__sombra {
  position: absolute;
  left: 12%;
  right: 12%;
  bottom: -14px;
  height: 26px;
  border-radius: 50%;
  background: radial-gradient(closest-side, rgba(22, 31, 43, .34), transparent 74%);
  filter: blur(5px);
  z-index: 0;
  animation: mf-sombra 7s ease-in-out 1100ms infinite;
}

@keyframes mf-entra {
  from { opacity: 0; transform: translateY(26px) scale(.965) }
  to   { opacity: 1; transform: none }
}
@keyframes mf-flutua {
  0%, 100% { transform: translateY(0) }
  50%      { transform: translateY(-9px) }
}
@keyframes mf-sombra {
  0%, 100% { transform: scaleX(1);    opacity: .85 }
  50%      { transform: scaleX(.93);  opacity: .6 }
}
@keyframes mf-halo {
  0%, 100% { opacity: .75 }
  50%      { opacity: 1 }
}
@keyframes mf-brilho {
  from { background-position: 150% 0 }
  to   { background-position: -110% 0 }
}

@media (prefers-reduced-motion: reduce) {
  .mf-freezer { transform: none }
  .mf-freezer__flutua,
  .mf-freezer__sombra,
  .mf-freezer__halo,
  .mf-freezer__brilho { animation: none }
  .mf-freezer__brilho { opacity: 0 }
}
</style>
