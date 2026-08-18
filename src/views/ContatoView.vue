<script setup>
import CabecalhoPagina from '@/components/CabecalhoPagina.vue'
import CosturaPulso from '@/components/CosturaPulso.vue'
import { empresa, microcopyB2B } from '@/data/conteudo'

const msgPonto = encodeURIComponent('Olá! Quero levar a MarmiFitness para o meu estabelecimento. ')
</script>

<template>
  <div>
    <CabecalhoPagina
      label="Contato comercial"
      titulo="Falar com quem cuida das"
      grifo="parcerias"
      chamada="Atendimento para estabelecimentos que querem instalar o freezer e para redes interessadas em fabricação white label."
    />

    <CosturaPulso de="branco" para="escuro" sentido="desce" animar />

    <section class="mf-faixa-escura mf-secao">
      <div class="mf-container">
        <div class="mf-canais">
        <article class="mf-canal" v-revelar>
          <span class="mf-label">WhatsApp comercial</span>
          <p class="mf-canal__dado">{{ empresa.whatsappExibicao }}</p>
          <p class="mf-corpo">Resposta no horário comercial, de segunda a sexta.</p>
          <v-btn
            class="mf-btn mf-btn--primario mf-canal__btn"
            :href="`https://wa.me/${empresa.whatsapp}?text=${msgPonto}`"
            target="_blank"
            rel="noopener"
          >
            Abrir conversa
          </v-btn>
        </article>

        <article class="mf-canal" v-revelar="{ atraso: 90 }">
          <span class="mf-label">E-mail</span>
          <p class="mf-canal__dado mf-canal__dado--mono">{{ empresa.email }}</p>
          <p class="mf-corpo">Para propostas, documentos e contratos de fabricação.</p>
          <v-btn
            class="mf-btn mf-btn--secundario mf-canal__btn"
            :href="`mailto:${empresa.email}`"
          >
            Enviar e-mail
          </v-btn>
        </article>

        <article class="mf-canal" v-revelar="{ atraso: 180 }">
          <span class="mf-label">Unidade de produção</span>
          <p class="mf-canal__dado">{{ empresa.bairro }}</p>
          <p class="mf-corpo">
            {{ empresa.cidade }}/{{ empresa.uf }}<br>
            Atendimento a estabelecimentos da região metropolitana.
          </p>
          <p class="mf-canal__cnpj">
            {{ empresa.razaoSocial }}<br>CNPJ {{ empresa.cnpj }}
          </p>
        </article>
      </div>

      <div class="mf-outros" v-revelar="{ atraso: 240 }">
        <span class="mf-label">Também nos encontre em</span>
        <div class="mf-outros__links">
          <a class="mf-outros__link" :href="empresa.instagramUrl" target="_blank" rel="noopener">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none" />
            </svg>
            <span>
              <strong>Instagram</strong>
              <em>@{{ empresa.instagram }}</em>
            </span>
          </a>
          <a class="mf-outros__link" :href="empresa.reclameAquiUrl" target="_blank" rel="noopener">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true">
              <path d="M21 12a8 8 0 1 1-3.2-6.4" />
              <path d="M12 7.5v5" stroke-linecap="round" />
              <circle cx="12" cy="16.2" r="1.1" fill="currentColor" stroke="none" />
            </svg>
            <span>
              <strong>Reclame Aqui</strong>
              <em>{{ empresa.reclameAqui }}</em>
            </span>
          </a>
        </div>
        </div>
      </div>
    </section>

    <CosturaPulso de="escuro" para="claro" sentido="sobe" />

    <section class="mf-faixa-clara mf-secao">
      <div class="mf-container mf-cta">
        <span class="mf-tick" />
        <h2 class="mf-h2 mf-cta__titulo">Prefere já mandar os dados do ponto?</h2>
        <p class="mf-corpo mf-cta__texto">
          O formulário reúne o que precisamos para avaliar a instalação do freezer
          e adianta a proposta.
        </p>
        <v-btn class="mf-btn mf-btn--primario" to="/seja-ponto-de-venda" size="large">
          Seja um ponto de venda
        </v-btn>
        <p class="mf-microcopy">{{ microcopyB2B }}</p>
      </div>
    </section>
  </div>
</template>

<style scoped>
.mf-canais { display: grid; gap: 32px; grid-template-columns: 1fr }
@media (min-width: 860px) { .mf-canais { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 40px } }
.mf-canal__dado { font-family: var(--mf-display); font-weight: 800; font-size: 24px; margin: 10px 0 12px; color: #fff }
.mf-canal__dado--mono { font-family: var(--mf-mono); font-weight: 600; font-size: 17px; word-break: break-all }
.mf-canal__btn { margin-top: 20px }
.mf-canal__cnpj { margin-top: 18px; font-family: var(--mf-mono); font-size: 12px; line-height: 1.7; color: rgba(255,255,255,.55) }

.mf-outros { margin-top: 56px; padding-top: 40px; border-top: 1px solid rgba(255,255,255,.14) }
.mf-outros__links { display: flex; gap: 16px; flex-wrap: wrap; margin-top: 20px }
.mf-outros__link {
  display: inline-flex; align-items: center; gap: 14px; text-decoration: none;
  padding: 16px 22px; border-radius: 8px; color: #fff;
  border: 1px solid rgba(255,255,255,.18);
  transition: border-color .2s, background-color .2s;
}
.mf-outros__link svg { width: 26px; height: 26px; color: var(--mf-lima); flex: 0 0 auto }
.mf-outros__link strong { display: block; font-size: 15px }
.mf-outros__link em { display: block; font-style: normal; font-family: var(--mf-mono); font-size: 13px; color: rgba(255,255,255,.62); margin-top: 2px }
.mf-outros__link:hover { border-color: var(--mf-lima); background: rgba(128,204,40,.08) }

.mf-cta { max-width: 720px }
.mf-cta__titulo { margin-top: 18px }
.mf-cta__texto { margin: 16px 0 32px }
.mf-microcopy {
  margin-top: 32px; font-size: 13px; line-height: 1.55; max-width: 560px;
  color: var(--mf-grafite-muted); border-left: 3px solid var(--mf-lima); padding-left: 12px;
}
</style>
