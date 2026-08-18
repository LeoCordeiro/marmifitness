import 'vuetify/styles'
import '@mdi/font/css/materialdesignicons.css'
import { createVuetify } from 'vuetify'
import { aliases, mdi } from 'vuetify/iconsets/mdi'

/**
 * Tokens transcritos do contrato visual (design-previews/direcao-aprovada.html).
 * Nenhum hex escrito à mão em componente — sempre via tema ou var(--mf-*).
 */
export default createVuetify({
  icons: { defaultSet: 'mdi', aliases, sets: { mdi } },
  theme: {
    defaultTheme: 'marmi',
    themes: {
      marmi: {
        dark: false,
        colors: {
          primary: '#80CC28',            // lima oficial — CTA, costura, acento
          secondary: '#212C3A',          // grafite oficial — títulos e texto
          background: '#FFFFFF',
          surface: '#FFFFFF',
          'surface-variant': '#F1F4F6',
          error: '#B3261E',
          info: '#212C3A',
          success: '#4A7A18',
          warning: '#946200',
          // derivados do contrato
          'lima-hover': '#68A621',
          'lima-texto': '#4A7A18',        // lima que passa AA em texto sobre claro
          'grafite-profundo': '#161F2B',
          'neutro-claro': '#F1F4F6',
          'grafite-elevado': '#304054',
          'grafite-muted': '#57677A',
          'linha-neutra': '#DAE2E7',
          // texto sobre o lima: grafite profundo dá 7,7:1. Branco daria 1,98:1.
          'on-primary': '#161F2B',
          'on-secondary': '#FFFFFF'
        }
      }
    }
  },
  defaults: {
    VBtn: { rounded: 'md', elevation: 0 },
    VTextField: { variant: 'outlined', density: 'comfortable', color: 'secondary' },
    VSelect: { variant: 'outlined', density: 'comfortable', color: 'secondary' },
    VTextarea: { variant: 'outlined', density: 'comfortable', color: 'secondary' }
  }
})
