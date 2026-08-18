<script setup>
import CabecalhoPagina from '@/components/CabecalhoPagina.vue'
import CosturaPulso from '@/components/CosturaPulso.vue'
import { empresa, microcopyB2B } from '@/data/conteudo'
</script>

<template>
  <div>
    <CabecalhoPagina
      label="Documentos"
      titulo="Política de"
      grifo="consignação"
      chamada="As regras que valem entre a MarmiFitness e o estabelecimento parceiro enquanto o freezer estiver no ponto."
    />

    <CosturaPulso de="branco" para="claro" sentido="sobe" animar />

    <section class="mf-faixa-clara mf-secao">
      <div class="mf-container mf-doc">
        <div class="mf-doc__resumo">
          <span class="mf-label">Em uma frase</span>
          <p class="mf-doc__frase">
            A mercadoria continua sendo da MarmiFitness até ser vendida. O parceiro
            guarda, expõe e vende — e recebe um percentual por unidade efetivamente vendida.
          </p>
        </div>

        <h2 class="mf-h3">1. O que é a consignação</h2>
        <p class="mf-corpo">
          Consignação é a entrega de mercadoria para venda sem transferência de propriedade.
          A MarmiFitness instala um freezer identificado com a marca no estabelecimento
          parceiro e o abastece com refeições congeladas. Essas refeições permanecem de
          propriedade da MarmiFitness até o momento da venda ao consumidor final. O
          estabelecimento não compra estoque, não emite nota de compra e não assume o
          risco da mercadoria parada.
        </p>

        <h2 class="mf-h3">2. Propriedade do freezer e do estoque</h2>
        <p class="mf-corpo">
          O freezer é um bem cedido em comodato: continua pertencendo à MarmiFitness
          durante toda a parceria e é retirado quando ela terminar. O mesmo vale para
          adesivagem, displays e qualquer material de ponto de venda. O estoque dentro do
          freezer segue o mesmo regime — é da MarmiFitness até a venda.
        </p>
        <p class="mf-corpo">
          Ao parceiro cabe zelar pelo equipamento em uso normal: mantê-lo ligado, limpo e
          em local adequado. Danos por mau uso, deslocamento sem aviso ou desligamento
          proposital do equipamento são de responsabilidade do estabelecimento.
        </p>

        <h2 class="mf-h3">3. Condições do ponto</h2>
        <ul class="mf-doc__lista">
          <li>Espaço acessível ao público, com tomada de energia por perto.</li>
          <li>Freezer ligado de forma contínua — o produto é congelado e não pode descongelar.</li>
          <li>Acesso da equipe da MarmiFitness ao freezer no horário de funcionamento, para reposição e conferência.</li>
          <li>Nenhum outro produto guardado dentro do freezer sem acordo prévio.</li>
        </ul>

        <h2 class="mf-h3">4. Reposição e composição do mix</h2>
        <p class="mf-corpo">
          A MarmiFitness acompanha o giro e repõe o estoque na periodicidade combinada com
          o parceiro, sem custo para o estabelecimento e sem necessidade de pedido. O mix
          de sabores é definido em conjunto e pode ser ajustado conforme o que vende melhor
          naquele ponto. Produto com baixa saída é substituído por outro item da linha.
        </p>

        <h2 class="mf-h3">5. Registro de vendas e acerto financeiro</h2>
        <p class="mf-corpo">
          O estabelecimento registra as vendas na forma combinada no início da parceria.
          A cada visita de reposição é feita a conferência entre o estoque físico e o
          registro, e desse encontro sai o acerto do período.
        </p>
        <p class="mf-corpo">
          O parceiro recebe um percentual por unidade efetivamente vendida. <strong>Não há
          taxa fixa, mensalidade, aluguel de espaço nem cobrança pelo equipamento.</strong>
          Se nada for vendido no período, nada é devido por nenhuma das partes — o custo do
          estoque parado é da MarmiFitness.
        </p>

        <h2 class="mf-h3">6. Validade, troca e perdas</h2>
        <p class="mf-corpo">
          O controle de validade é responsabilidade da MarmiFitness. Produto próximo do
          vencimento é recolhido e substituído nas visitas de reposição, sem custo para o
          parceiro. Perdas decorrentes de falha do equipamento, de queda de energia
          prolongada ou de manuseio incorreto no estabelecimento são avaliadas caso a caso.
        </p>

        <h2 class="mf-h3">7. Uso da marca</h2>
        <p class="mf-corpo">
          O parceiro pode divulgar que é um ponto de venda MarmiFitness e usar o material
          fornecido para isso. O uso da marca fica restrito a esse fim: não autoriza
          revenda para terceiros, sublocação do espaço do freezer nem alteração da
          identidade visual do equipamento.
        </p>

        <h2 class="mf-h3">8. Vigência e encerramento</h2>
        <p class="mf-corpo">
          A parceria vigora por prazo indeterminado e pode ser encerrada por qualquer uma
          das partes, mediante aviso prévio. No encerramento, a MarmiFitness recolhe o
          freezer, o material de ponto de venda e o estoque remanescente, e é feito o
          acerto final do que já havia sido vendido.
        </p>

        <h2 class="mf-h3">9. O que esta página é</h2>
        <p class="mf-corpo">
          Este texto descreve como o modelo funciona e serve para o estabelecimento avaliar
          a parceria antes de se cadastrar. <strong>Ele não substitui o contrato.</strong>
          Percentual por unidade, periodicidade de reposição, forma de registro das vendas,
          prazo de aviso prévio e demais condições comerciais são definidos no contrato
          assinado entre as partes, que prevalece sobre o que estiver aqui.
        </p>

        <p class="mf-doc__nota">
          {{ microcopyB2B }} Dúvidas sobre estas condições:
          <a class="mf-link" :href="`mailto:${empresa.email}`">{{ empresa.email }}</a>
          ou WhatsApp
          <a class="mf-link" :href="`https://wa.me/${empresa.whatsapp}`" target="_blank" rel="noopener">{{ empresa.whatsappExibicao }}</a>.
        </p>
      </div>
    </section>

    <CosturaPulso de="claro" para="escuro" sentido="desce" />

    <section class="mf-faixa-escura mf-secao">
      <div class="mf-container mf-cta">
        <span class="mf-tick" />
        <h2 class="mf-h2 mf-cta__titulo">Fez sentido para o seu estabelecimento?</h2>
        <p class="mf-corpo mf-cta__texto">
          Envie os dados do ponto e avaliamos juntos a instalação do freezer.
        </p>
        <v-btn class="mf-btn mf-btn--primario" to="/seja-ponto-de-venda" size="large">
          Seja um ponto de venda
        </v-btn>
      </div>
    </section>
  </div>
</template>

<style scoped>
.mf-doc { max-width: 780px }
.mf-doc .mf-h3 { margin-top: 40px }
.mf-doc .mf-corpo { margin-top: 12px }
.mf-doc__resumo {
  background: var(--mf-branco);
  border: 1px solid var(--mf-linha-neutra);
  border-left: 4px solid var(--mf-lima);
  border-radius: 8px;
  padding: 24px 26px;
  margin-bottom: 8px;
}
.mf-doc__frase {
  margin: 10px 0 0;
  font-family: var(--mf-display);
  font-weight: 700;
  font-size: 19px;
  line-height: 1.45;
  color: var(--mf-grafite);
}
@media (min-width: 768px) { .mf-doc__frase { font-size: 21px } }
.mf-doc__lista { list-style: none; padding: 0; margin: 16px 0 0 }
.mf-doc__lista li {
  position: relative; padding-left: 20px; margin-bottom: 10px;
  color: var(--mf-grafite-muted); font-size: 16px; line-height: 1.6;
}
.mf-doc__lista li::before {
  content: ""; position: absolute; left: 0; top: 11px;
  width: 9px; height: 3px; border-radius: 2px; background: var(--mf-lima);
}
.mf-doc__nota {
  margin-top: 48px; font-size: 13px; line-height: 1.6;
  color: var(--mf-grafite-muted); border-left: 3px solid var(--mf-lima); padding-left: 12px;
}
.mf-cta { max-width: 720px }
.mf-cta__titulo { margin-top: 18px }
.mf-cta__texto { margin: 16px 0 32px }
</style>
