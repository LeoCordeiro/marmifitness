import { createRouter, createWebHashHistory } from 'vue-router'

const rotas = [
  { path: '/', name: 'home', component: () => import('@/views/HomeView.vue'), meta: { titulo: 'MarmiFitness — marmita fit para o seu estabelecimento' } },
  { path: '/modelo', name: 'modelo', component: () => import('@/views/ModeloView.vue'), meta: { titulo: 'O modelo de parceria — MarmiFitness' } },
  { path: '/linha', name: 'linha', component: () => import('@/views/LinhaView.vue'), meta: { titulo: 'A linha de pratos — MarmiFitness' } },
  { path: '/white-label', name: 'white-label', component: () => import('@/views/WhiteLabelView.vue'), meta: { titulo: 'White label — MarmiFitness' } },
  { path: '/seja-ponto-de-venda', name: 'ponto-de-venda', component: () => import('@/views/PontoVendaView.vue'), meta: { titulo: 'Seja um ponto de venda — MarmiFitness' } },
  { path: '/contato', name: 'contato', component: () => import('@/views/ContatoView.vue'), meta: { titulo: 'Contato comercial — MarmiFitness' } },
  { path: '/politica-de-consignacao', name: 'consignacao', component: () => import('@/views/ConsignacaoView.vue'), meta: { titulo: 'Política de consignação — MarmiFitness' } },
  { path: '/privacidade', name: 'privacidade', component: () => import('@/views/PrivacidadeView.vue'), meta: { titulo: 'Política de privacidade — MarmiFitness' } },
  { path: '/termos', name: 'termos', component: () => import('@/views/TermosView.vue'), meta: { titulo: 'Termos de uso — MarmiFitness' } },
  { path: '/:pathMatch(.*)*', name: 'nao-encontrado', component: () => import('@/views/NaoEncontradoView.vue'), meta: { titulo: 'Página não encontrada — MarmiFitness' } }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes: rotas,
  // com hash routing a âncora precisa ser resolvida na mão: o navegador já
  // consumiu o '#' para a rota e não rola sozinho até o elemento
  scrollBehavior(para, de, salvo) {
    if (salvo) return salvo
    if (para.hash) {
      const alvo = document.querySelector(para.hash)
      if (alvo) return { el: para.hash, behavior: 'smooth', top: 88 }
    }
    return { top: 0 }
  }
})

router.afterEach((para) => {
  if (para.meta?.titulo) document.title = para.meta.titulo
})

export default router
