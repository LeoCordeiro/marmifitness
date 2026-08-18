<script setup>
import LogoMarmi from './LogoMarmi.vue'
import { empresa, microcopyB2B } from '@/data/conteudo'

const ano = new Date().getFullYear()
</script>

<template>
  <footer class="mf-rodape mf-faixa-escura">
    <div class="mf-container">
      <div class="mf-rodape__grade">
        <div>
          <LogoMarmi :altura="48" tema="escuro" />
          <p class="mf-corpo mf-rodape__sobre">
            Fábrica de marmitas fit congeladas. Fornecemos para academias, mercados,
            redes fitness e lojas de suplemento em regime de consignação.
          </p>
          <p class="mf-rodape__microcopy">{{ microcopyB2B }}</p>

          <div class="mf-redes">
            <a
              class="mf-redes__link"
              :href="empresa.instagramUrl"
              target="_blank"
              rel="noopener"
              :aria-label="`Instagram da MarmiFitness, perfil @${empresa.instagram}`"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none" />
              </svg>
              <span>@{{ empresa.instagram }}</span>
            </a>
            <a
              class="mf-redes__link"
              :href="empresa.reclameAquiUrl"
              target="_blank"
              rel="noopener"
              aria-label="Página da MarmiFitness no Reclame Aqui"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true">
                <path d="M21 12a8 8 0 1 1-3.2-6.4" />
                <path d="M12 7.5v5" stroke-linecap="round" />
                <circle cx="12" cy="16.2" r="1.1" fill="currentColor" stroke="none" />
              </svg>
              <span>Reclame Aqui</span>
            </a>
          </div>
        </div>

        <div>
          <span class="mf-label">Navegação</span>
          <ul class="mf-rodape__lista">
            <li><RouterLink to="/">Início</RouterLink></li>
            <li><RouterLink to="/modelo">O modelo</RouterLink></li>
            <li><RouterLink to="/linha">A linha</RouterLink></li>
            <li><RouterLink to="/white-label">White label</RouterLink></li>
            <li><RouterLink to="/seja-ponto-de-venda">Seja um ponto de venda</RouterLink></li>
            <li><RouterLink to="/contato">Contato</RouterLink></li>
          </ul>
        </div>

        <div>
          <span class="mf-label">Atendimento comercial</span>
          <ul class="mf-rodape__lista">
            <li><a :href="`https://wa.me/${empresa.whatsapp}`" target="_blank" rel="noopener">WhatsApp {{ empresa.whatsappExibicao }}</a></li>
            <li><a :href="`mailto:${empresa.email}`">{{ empresa.email }}</a></li>
            <li>{{ empresa.bairro }}, {{ empresa.cidade }}/{{ empresa.uf }}</li>
          </ul>
          <span class="mf-label mf-rodape__label2">Documentos</span>
          <ul class="mf-rodape__lista">
            <li><RouterLink to="/politica-de-consignacao">Política de consignação</RouterLink></li>
            <li><RouterLink to="/privacidade">Política de privacidade</RouterLink></li>
            <li><RouterLink to="/termos">Termos de uso</RouterLink></li>
          </ul>
        </div>
      </div>

      <div class="mf-rodape__base">
        <span>{{ empresa.razaoSocial }} · CNPJ {{ empresa.cnpj }}</span>
        <span>CNAE {{ empresa.cnae }}</span>
        <span>© {{ ano }} {{ empresa.marca }}</span>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.mf-rodape { padding: 56px 0 32px }
.mf-rodape__grade {
  display: grid; gap: 40px; grid-template-columns: 1fr;
  padding-bottom: 40px;
}
@media (min-width: 860px) {
  .mf-rodape__grade { grid-template-columns: 1.6fr 1fr 1.2fr; gap: 56px }
}
.mf-rodape__sobre { margin-top: 20px; max-width: 420px }
.mf-rodape__microcopy {
  margin-top: 16px; font-size: 13px; line-height: 1.55;
  color: rgba(255,255,255,.6); max-width: 420px;
  border-left: 3px solid var(--mf-lima); padding-left: 12px;
}
.mf-rodape__lista { list-style: none; padding: 0; margin: 14px 0 0 }
.mf-rodape__lista li { margin-bottom: 10px; color: rgba(255,255,255,.72); font-size: 15px }
.mf-rodape__lista a { color: rgba(255,255,255,.72); text-decoration: none; transition: color .2s }
.mf-rodape__lista a:hover { color: var(--mf-lima) }
.mf-rodape__label2 { margin-top: 26px }
.mf-redes { display: flex; gap: 12px; flex-wrap: wrap; margin-top: 22px }
.mf-redes__link {
  display: inline-flex; align-items: center; gap: 8px;
  padding: 9px 14px; border-radius: 6px; text-decoration: none;
  border: 1px solid rgba(255,255,255,.18); color: rgba(255,255,255,.82);
  font-size: 14px; font-weight: 600;
  transition: border-color .2s, color .2s, background-color .2s;
}
.mf-redes__link svg { width: 18px; height: 18px; flex: 0 0 auto }
.mf-redes__link:hover { border-color: var(--mf-lima); color: var(--mf-lima); background: rgba(128,204,40,.08) }
.mf-rodape__base {
  border-top: 1px solid rgba(255,255,255,.12); padding-top: 24px;
  display: flex; flex-wrap: wrap; gap: 8px 28px;
  font-family: var(--mf-mono); font-size: 12px; color: rgba(255,255,255,.55);
}
</style>
