<script setup>
import { ref, reactive, computed, watch } from 'vue'
import CabecalhoPagina from '@/components/CabecalhoPagina.vue'
import CosturaPulso from '@/components/CosturaPulso.vue'
import IconeBeneficio from '@/components/IconeBeneficio.vue'
import { beneficios, empresa, microcopyB2B, tiposEstabelecimento, faixasFluxo } from '@/data/conteudo'
import { formatarCnpj, cnpjValido, formatarTelefone, telefoneValido, apenasDigitos } from '@/utils/cnpj'

const formEl = ref(null)
const enviando = ref(false)
const erroGeral = ref('')

const dados = reactive({
  responsavel: '',
  estabelecimento: '',
  cnpj: '',
  tipo: null,
  cidade: '',
  fluxo: null,
  espaco: null,
  telefone: '',
  consentimento: false
})

const obrigatorio = (v) => (!!v && String(v).trim().length > 0) || 'Campo obrigatório'

const regras = {
  responsavel: [obrigatorio, (v) => String(v).trim().length >= 3 || 'Informe o nome completo'],
  estabelecimento: [obrigatorio],
  cnpj: [obrigatorio, (v) => cnpjValido(v) || 'CNPJ inválido — confira os números'],
  tipo: [(v) => !!v || 'Selecione o tipo de estabelecimento'],
  cidade: [obrigatorio],
  fluxo: [(v) => !!v || 'Selecione a faixa de fluxo'],
  espaco: [(v) => v !== null || 'Informe se há espaço e tomada'],
  telefone: [obrigatorio, (v) => telefoneValido(v) || 'Telefone incompleto'],
  consentimento: [(v) => v === true || 'É preciso concordar para enviar os dados']
}

/**
 * Máscara aplicada em `watch`, não dentro do binding.
 *
 * Formatar no caminho do v-model (computed com setter, ou `:model-value` +
 * `@update:model-value`) reescreve o valor no mesmo tick em que o Vuetify está
 * validando: a mensagem "CNPJ inválido" ficava grudada mesmo depois de o campo
 * já mostrar um CNPJ válido, e o envio travava para sempre. O watch formata no
 * tick seguinte e a revalidação acontece sobre o valor final.
 */
watch(() => dados.cnpj, (v) => {
  const f = formatarCnpj(v)
  if (f !== v) dados.cnpj = f
})
watch(() => dados.telefone, (v) => {
  const f = formatarTelefone(v)
  if (f !== v) dados.telefone = f
})

const mensagemWhatsapp = computed(() => {
  const linhas = [
    '*Novo ponto de venda — MarmiFitness*',
    '',
    `*Responsável:* ${dados.responsavel}`,
    `*Estabelecimento:* ${dados.estabelecimento}`,
    `*CNPJ:* ${dados.cnpj}`,
    `*Tipo:* ${dados.tipo ?? '-'}`,
    `*Cidade/bairro:* ${dados.cidade}`,
    `*Fluxo médio:* ${dados.fluxo ?? '-'}`,
    `*Espaço e tomada para o freezer:* ${dados.espaco === true ? 'Sim' : 'Não'}`,
    `*Telefone:* ${dados.telefone}`
  ]
  return encodeURIComponent(linhas.join('\n'))
})

async function enviar() {
  erroGeral.value = ''
  const { valid } = await formEl.value.validate()
  if (!valid) {
    erroGeral.value = 'Confira os campos destacados antes de enviar.'
    // leva o foco para o primeiro erro em vez de deixar o usuário procurar
    document.querySelector('.v-input--error input, .v-input--error .v-field')?.focus()
    return
  }
  enviando.value = true
  const url = `https://wa.me/${empresa.whatsapp}?text=${mensagemWhatsapp.value}`
  window.open(url, '_blank', 'noopener')
  enviando.value = false
}
</script>

<template>
  <div>
    <CabecalhoPagina
      label="Seja um ponto de venda"
      titulo="Cadastre seu estabelecimento e receba a"
      grifo="proposta"
      chamada="Avaliamos o fluxo de público e o espaço disponível, e retornamos com as condições de instalação do freezer."
    />

    <CosturaPulso de="branco" para="escuro" sentido="desce" animar />

    <!-- reforço dos benefícios antes do formulário -->
    <section class="mf-faixa-escura mf-secao">
      <div class="mf-container">
        <span class="mf-label">O que você recebe</span>
        <div class="mf-reforco">
          <article v-for="(b, i) in beneficios" :key="b.id" v-revelar="{ atraso: i * 80 }">
            <IconeBeneficio :nome="b.icone" />
            <h2 class="mf-h3 mf-reforco__titulo">{{ b.titulo }}</h2>
            <p class="mf-corpo">{{ b.texto }}</p>
          </article>
        </div>
      </div>
    </section>

    <CosturaPulso de="escuro" para="claro" sentido="sobe" />

    <!-- ===================== FORMULÁRIO ===================== -->
    <section class="mf-faixa-clara mf-secao">
      <div class="mf-container mf-form-area">
        <h2 class="mf-h2">Dados do estabelecimento</h2>
        <span class="mf-tick mf-form-area__tick" />

        <!-- validate-on="input": sem isso a mensagem de erro fica grudada depois
             que o usuário corrige o campo, até ele tentar enviar de novo -->
        <v-form ref="formEl" class="mf-form" validate-on="input" novalidate @submit.prevent="enviar">
          <div class="mf-form__grade">
            <v-text-field
              v-model="dados.responsavel"
              :rules="regras.responsavel"
              label="Nome do responsável"
              autocomplete="name"
              required
            />
            <v-text-field
              v-model="dados.estabelecimento"
              :rules="regras.estabelecimento"
              label="Nome do estabelecimento"
              autocomplete="organization"
              required
            />
            <v-text-field
              v-model="dados.cnpj"
              :rules="regras.cnpj"
              label="CNPJ"
              placeholder="00.000.000/0000-00"
              inputmode="numeric"
              maxlength="18"
              required
              hint="Atendemos apenas pessoa jurídica"
              persistent-hint
            />
            <v-select
              v-model="dados.tipo"
              :items="tiposEstabelecimento"
              :rules="regras.tipo"
              label="Tipo de estabelecimento"
              required
            />
            <v-text-field
              v-model="dados.cidade"
              :rules="regras.cidade"
              label="Cidade e bairro"
              autocomplete="address-level2"
              required
            />
            <v-select
              v-model="dados.fluxo"
              :items="faixasFluxo"
              :rules="regras.fluxo"
              label="Fluxo médio de pessoas por dia"
              required
            />
            <v-text-field
              v-model="dados.telefone"
              :rules="regras.telefone"
              label="Telefone ou WhatsApp"
              placeholder="(11) 90000-0000"
              inputmode="tel"
              maxlength="15"
              autocomplete="tel"
              required
            />
            <div class="mf-form__espaco">
              <span class="mf-form__pergunta">Tem espaço e tomada para o freezer?</span>
              <v-radio-group
                v-model="dados.espaco"
                :rules="regras.espaco"
                inline
                hide-details="auto"
                color="secondary"
              >
                <v-radio label="Sim" :value="true" />
                <v-radio label="Não" :value="false" />
              </v-radio-group>
            </div>
          </div>

          <v-checkbox
            v-model="dados.consentimento"
            :rules="regras.consentimento"
            color="secondary"
            class="mf-form__consent"
          >
            <template #label>
              <span>
                Autorizo a MarmiFitness a usar estes dados para retorno comercial,
                conforme a
                <RouterLink to="/privacidade" class="mf-link mf-form__linkpol">política de privacidade</RouterLink>.
              </span>
            </template>
          </v-checkbox>

          <p v-if="erroGeral" class="mf-form__erro" role="alert">{{ erroGeral }}</p>

          <v-btn
            type="submit"
            class="mf-btn mf-btn--primario mf-form__enviar"
            size="large"
            :loading="enviando"
          >
            Enviar pelo WhatsApp
          </v-btn>

          <p class="mf-form__microcopy">{{ microcopyB2B }}</p>
          <p class="mf-form__aviso">
            Ao enviar, abrimos o WhatsApp com a mensagem já preenchida. Nada é gravado
            neste site — os dados seguem direto para o atendimento comercial.
          </p>
        </v-form>
      </div>
    </section>
  </div>
</template>

<style scoped>
.mf-reforco { display: grid; gap: 32px; margin-top: 32px; grid-template-columns: 1fr }
@media (min-width: 820px) { .mf-reforco { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 40px } }
.mf-reforco__titulo { margin: 16px 0 10px }

.mf-form-area { max-width: 880px }
.mf-form-area__tick { margin: 16px 0 32px }
.mf-form__grade { display: grid; gap: 4px 24px; grid-template-columns: 1fr }
@media (min-width: 700px) { .mf-form__grade { grid-template-columns: repeat(2, minmax(0, 1fr)) } }
.mf-form__espaco { padding: 4px 0 12px }
.mf-form__pergunta { display: block; font-weight: 600; font-size: 15px; margin-bottom: 4px; color: var(--mf-grafite) }
.mf-form__consent { margin-top: 8px }
.mf-form__linkpol { border-bottom-width: 2px }
.mf-form__erro {
  color: #B3261E; font-weight: 600; font-size: 15px; margin: 8px 0 0;
  border-left: 3px solid #B3261E; padding-left: 12px;
}
.mf-form__enviar { margin-top: 24px }
.mf-form__microcopy {
  margin-top: 28px; font-size: 13px; line-height: 1.55; max-width: 560px;
  color: var(--mf-grafite-muted); border-left: 3px solid var(--mf-lima); padding-left: 12px;
}
.mf-form__aviso { margin-top: 14px; font-size: 13px; line-height: 1.55; max-width: 560px; color: var(--mf-grafite-muted) }
</style>
