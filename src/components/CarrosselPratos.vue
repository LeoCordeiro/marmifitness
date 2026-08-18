<script setup>
import { categoriasLinha } from '@/data/conteudo'

/**
 * Esteira contínua com as fotos da linha.
 *
 * Movimento constante para a esquerda, em animação CSS — sem JavaScript: a lista
 * é renderizada duas vezes e a pista corre exatamente -50%, que é a largura de
 * uma cópia. No fim do ciclo o quadro coincide com o começo, então o loop não tem
 * emenda visível.
 */
</script>

<template>
  <div class="mf-esteira" aria-label="Fotos da linha de marmitas">
    <div class="mf-esteira__pista">
      <!-- sem loading="lazy" aqui: numa esteira em movimento a imagem só começaria
           a carregar ao entrar no quadro, e o card entra em branco. As duas cópias
           apontam para a mesma URL, então o navegador baixa cada foto uma vez só. -->
      <figure v-for="c in categoriasLinha" :key="c.id" class="mf-esteira__item">
        <img :src="c.foto" :alt="c.alt" width="760" height="760" decoding="async">
        <figcaption>{{ c.nome }}</figcaption>
      </figure>
      <!-- a segunda cópia é o que fecha o loop; aria-hidden para o leitor de tela
           não ler a linha inteira duas vezes -->
      <figure v-for="c in categoriasLinha" :key="c.id + '-2'" class="mf-esteira__item" aria-hidden="true">
        <img :src="c.foto" alt="" width="760" height="760" decoding="async">
        <figcaption>{{ c.nome }}</figcaption>
      </figure>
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
  animation: mf-esteira 48s linear infinite;
}
/* -50% precisa cair exatamente sobre uma cópia da lista. Com `gap` no flex isso
   não fecha: 12 itens têm 11 gaps, então metade da pista fica meio gap curta e o
   loop pula alguns pixels a cada volta. Com o espaçamento em margin-right cada
   item mede largura+margem, e a metade bate certo. */
@keyframes mf-esteira {
  from { transform: translate3d(0, 0, 0) }
  to   { transform: translate3d(-50%, 0, 0) }
}

.mf-esteira__item {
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
