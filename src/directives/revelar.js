/**
 * v-revelar — entrada por scroll com stagger opcional: v-revelar="{ atraso: 80 }"
 *
 * O elemento nasce VISÍVEL no HTML e só é escondido depois que o script confirma
 * que está rodando. Sem JS, nada some — conteúdo invisível é pior que sem animação.
 * Nada de clip-path aqui: clip-path quebra o disparo do IntersectionObserver.
 */
const reduzMovimento = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default {
  mounted(el, binding) {
    if (reduzMovimento() || !('IntersectionObserver' in window)) return
    const atraso = binding.value?.atraso ?? 0

    el.style.opacity = '0'
    el.style.transform = 'translateY(18px)'
    el.style.transition = `opacity 520ms cubic-bezier(.22,.7,.3,1) ${atraso}ms, transform 520ms cubic-bezier(.22,.7,.3,1) ${atraso}ms`

    const obs = new IntersectionObserver((entradas) => {
      entradas.forEach((e) => {
        if (!e.isIntersecting) return
        el.style.opacity = '1'
        el.style.transform = 'none'
        obs.unobserve(el)
      })
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' })

    obs.observe(el)
    el._obsRevelar = obs
  },
  unmounted(el) {
    el._obsRevelar?.disconnect()
  }
}
