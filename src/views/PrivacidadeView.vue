<script setup>
import CabecalhoPagina from '@/components/CabecalhoPagina.vue'
import { empresa } from '@/data/conteudo'
</script>

<template>
  <div>
    <CabecalhoPagina
      label="Documentos"
      titulo="Política de"
      grifo="privacidade"
      chamada="Como a MarmiFitness trata os dados enviados pelo formulário de cadastro de ponto de venda."
    />

    <section class="mf-faixa-branca mf-secao">
      <div class="mf-container mf-doc">
        <h2 class="mf-h3">Quem é o controlador</h2>
        <p class="mf-corpo">
          {{ empresa.razaoSocial }}, CNPJ {{ empresa.cnpj }}, com unidade em
          {{ empresa.bairro }}, {{ empresa.cidade }}/{{ empresa.uf }}, operando sob a marca
          {{ empresa.marca }}.
        </p>

        <h2 class="mf-h3">Quais dados são coletados</h2>
        <p class="mf-corpo">
          No formulário “Seja um ponto de venda” são informados: nome do responsável,
          nome do estabelecimento, CNPJ, tipo de estabelecimento, cidade e bairro,
          faixa de fluxo de público, disponibilidade de espaço e tomada, e telefone
          de contato.
        </p>

        <h2 class="mf-h3">Como esses dados trafegam</h2>
        <p class="mf-corpo">
          Este site <strong>não possui banco de dados e não armazena</strong> o que é
          digitado no formulário. Ao enviar, o navegador abre o WhatsApp com a mensagem
          já preenchida, e é você quem confirma o envio. A partir daí, os dados ficam na
          conversa de WhatsApp entre você e a MarmiFitness, sujeita também aos termos do
          próprio WhatsApp.
        </p>

        <h2 class="mf-h3">Para que os dados são usados</h2>
        <p class="mf-corpo">
          Exclusivamente para retorno comercial: avaliar a viabilidade de instalar um
          freezer no estabelecimento, apresentar as condições de parceria e dar
          continuidade à negociação. Não vendemos, alugamos nem compartilhamos esses
          dados com terceiros para fins de publicidade.
        </p>

        <h2 class="mf-h3">Base legal</h2>
        <p class="mf-corpo">
          O tratamento se apoia no consentimento manifestado no próprio formulário
          (art. 7º, I da Lei 13.709/2018) e nos procedimentos preliminares de contrato
          a pedido do titular (art. 7º, V). Os dados coletados são de contato
          profissional e da pessoa jurídica interessada na parceria.
        </p>

        <h2 class="mf-h3">Por quanto tempo ficam guardados</h2>
        <p class="mf-corpo">
          Enquanto durar a negociação e, depois dela, pelo prazo necessário para
          cumprir obrigações legais e contratuais. Encerrado o interesse comercial de
          ambas as partes, o histórico é descartado mediante solicitação.
        </p>

        <h2 class="mf-h3">Seus direitos</h2>
        <p class="mf-corpo">
          Você pode pedir confirmação do tratamento, acesso, correção, anonimização,
          portabilidade ou eliminação dos dados, e revogar o consentimento a qualquer
          momento. Basta escrever para
          <a class="mf-link" :href="`mailto:${empresa.email}`">{{ empresa.email }}</a>.
        </p>

        <h2 class="mf-h3">Cookies e medição</h2>
        <p class="mf-corpo">
          Este site não usa cookies de rastreamento, não roda ferramentas de analytics
          e não cria perfil de navegação. As fontes tipográficas são carregadas pelo
          Google Fonts, que registra a requisição conforme a política do próprio serviço.
        </p>

        <p class="mf-doc__nota">
          Documento em vigor desde a publicação do site. Alterações relevantes passam a
          valer na data em que forem publicadas nesta página.
        </p>
      </div>
    </section>
  </div>
</template>

<style scoped>
.mf-doc { max-width: 760px }
.mf-doc .mf-h3 { margin-top: 36px }
.mf-doc .mf-h3:first-child { margin-top: 0 }
.mf-doc .mf-corpo { margin-top: 12px }
.mf-doc__nota {
  margin-top: 44px; font-size: 13px; line-height: 1.6;
  color: var(--mf-grafite-muted); border-left: 3px solid var(--mf-lima); padding-left: 12px;
}
</style>
