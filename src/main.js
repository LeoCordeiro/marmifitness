import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import vuetify from './plugins/vuetify'
import revelar from './directives/revelar'
import contar from './directives/contar'
import './styles/marca.css'

createApp(App)
  .use(router)
  .use(vuetify)
  .directive('revelar', revelar)
  .directive('contar', contar)
  .mount('#app')
