<script setup>
import CabecalhoPagina from '@/components/CabecalhoPagina.vue'
import CosturaPulso from '@/components/CosturaPulso.vue'
import { whiteLabel, empresa } from '@/data/conteudo'

const mensagem = encodeURIComponent(
  'Olá! Tenho interesse na fabricação white label da MarmiFitness. Represento a empresa: '
)
</script>

<template>
  <div>
    <CabecalhoPagina
      label="White label"
      titulo="Sua marca, nossa"
      grifo="cozinha"
      :chamada="whiteLabel.chamada"
    />

    <CosturaPulso de="branco" para="escuro" sentido="desce" animar />

    <section class="mf-faixa-escura mf-secao">
      <div class="mf-container">
        <p class="mf-corpo mf-intro">{{ whiteLabel.texto }}</p>
        <div class="mf-itens">
          <article v-for="(i, idx) in whiteLabel.itens" :key="i.titulo" v-revelar="{ atraso: idx * 80 }">
            <span class="mf-tick mf-itens__tick" />
            <h2 class="mf-h3">{{ i.titulo }}</h2>
            <p class="mf-corpo mf-itens__texto">{{ i.texto }}</p>
          </article>
        </div>
      </div>
    </section>

    <CosturaPulso de="escuro" para="claro" sentido="sobe" />

    <section class="mf-faixa-clara mf-secao">
      <div class="mf-container mf-cta">
        <span class="mf-label">Contato comercial</span>
        <h2 class="mf-h2 mf-cta__titulo">Vamos desenhar a sua linha</h2>
        <span class="mf-tick mf-cta__tick" />
        <p class="mf-corpo mf-cta__texto">
          Volume, gramagem e periodicidade são definidos caso a caso. Envie o perfil da
          sua rede e retornamos com a proposta de fabricação.
        </p>
        <div class="mf-cta__acoes">
          <v-btn
            class="mf-btn mf-btn--primario"
            size="large"
            :href="`https://wa.me/${empresa.whatsapp}?text=${mensagem}`"
            target="_blank"
            rel="noopener"
          >
            Falar sobre white label
          </v-btn>
          <a class="mf-link" :href="`mailto:${empresa.email}?subject=White%20label%20MarmiFitness`">
            {{ empresa.email }}
          </a>
        </div>
        <p class="mf-nota">
          Frente em estruturação. O contrato de fabricação define volume mínimo,
          prazo de produção e propriedade da receita antes do primeiro lote.
        </p>
      </div>
    </section>
  </div>
</template>

<style scoped>
.mf-intro { max-width: 720px; font-size: 18px }
.mf-itens { display: grid; gap: 32px; margin-top: 44px; grid-template-columns: 1fr }
@media (min-width: 700px) { .mf-itens { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 40px } }
.mf-itens__tick { margin-bottom: 16px }
.mf-itens__texto { margin-top: 10px }

.mf-cta { max-width: 720px }
.mf-cta__titulo { margin-top: 12px }
.mf-cta__tick { margin: 16px 0 20px }
.mf-cta__texto { margin-bottom: 32px }
.mf-cta__acoes { display: flex; gap: 24px; align-items: center; flex-wrap: wrap }
.mf-nota {
  margin-top: 32px; font-size: 13px; line-height: 1.55; max-width: 560px;
  color: var(--mf-grafite-muted); border-left: 3px solid var(--mf-lima); padding-left: 12px;
}
</style>
