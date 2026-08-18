<script setup>
import CabecalhoPagina from '@/components/CabecalhoPagina.vue'
import { empresa, microcopyB2B } from '@/data/conteudo'
</script>

<template>
  <div>
    <CabecalhoPagina
      label="Documentos"
      titulo="Termos de"
      grifo="uso"
      chamada="Condições de uso deste site institucional."
    />

    <section class="mf-faixa-branca mf-secao">
      <div class="mf-container mf-doc">
        <h2 class="mf-h3">Natureza do site</h2>
        <p class="mf-corpo">
          Este é um site institucional da {{ empresa.marca }}
          ({{ empresa.razaoSocial }}, CNPJ {{ empresa.cnpj }}). Ele apresenta o modelo de
          parceria e a linha de produtos. <strong>Não é loja virtual</strong>: não há
          carrinho, preço de varejo, pagamento nem pedido pelo site.
        </p>

        <h2 class="mf-h3">A quem se destina</h2>
        <p class="mf-corpo">
          {{ microcopyB2B }} O formulário de cadastro exige CNPJ justamente por isso.
        </p>

        <h2 class="mf-h3">O que o envio do formulário significa</h2>
        <p class="mf-corpo">
          O envio manifesta interesse em avaliar uma parceria e <strong>não cria
          vínculo contratual</strong>. A instalação do freezer, o mix de produtos,
          o percentual por unidade vendida e a periodicidade de reposição são definidos
          em contrato próprio, assinado entre as partes.
        </p>

        <h2 class="mf-h3">Informações da linha de produtos</h2>
        <p class="mf-corpo">
          As descrições das categorias têm caráter informativo. Composição, gramagem e
          tabela nutricional constam no rótulo de cada produto, que prevalece sobre o
          que estiver descrito aqui. O mix disponível varia conforme a produção e o
          perfil de cada ponto.
        </p>

        <h2 class="mf-h3">Propriedade intelectual</h2>
        <p class="mf-corpo">
          A marca {{ empresa.marca }}, o logotipo, os textos e as ilustrações deste site
          pertencem à {{ empresa.razaoSocial }}. O material de ponto de venda cedido ao
          parceiro — incluindo a adesivagem do freezer — permanece de propriedade da
          MarmiFitness e é usado enquanto durar a parceria.
        </p>

        <h2 class="mf-h3">Disponibilidade</h2>
        <p class="mf-corpo">
          Procuramos manter o site sempre no ar, mas ele pode ficar indisponível por
          manutenção ou por falha de serviços de terceiros. Isso não gera obrigação de
          indenização.
        </p>

        <h2 class="mf-h3">Foro</h2>
        <p class="mf-corpo">
          Estes termos são regidos pela legislação brasileira. Fica eleito o foro da
          comarca de {{ empresa.cidade }}/{{ empresa.uf }} para resolver questões deles
          decorrentes.
        </p>

        <p class="mf-doc__nota">
          Dúvidas sobre estes termos:
          <a class="mf-link" :href="`mailto:${empresa.email}`">{{ empresa.email }}</a>.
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
