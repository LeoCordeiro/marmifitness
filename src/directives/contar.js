/**
 * v-contar="{ ate: 30, sufixo: '%' }" — conta de zero ao entrar na viewport.
 *
 * O valor FINAL fica no HTML e só é zerado depois que o script confirma que está
 * rodando: sem JS o site mostra 30%, não 0%. Num site B2B o número é o argumento
 * de venda — número errado na tela é pior que número sem animação.
 */
const reduzMovimento = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default {
  mounted(el, binding) {
    const ate = Number(binding.value?.ate)
    const sufixo = binding.value?.sufixo ?? ''
    const prefixo = binding.value?.prefixo ?? ''
    if (!Number.isFinite(ate)) return

    const final = () => { el.textContent = prefixo + ate + sufixo }
    if (reduzMovimento() || !('IntersectionObserver' in window)) return final()

    el.textContent = prefixo + '0' + sufixo

    const obs = new IntersectionObserver((entradas) => {
      entradas.forEach((e) => {
        if (!e.isIntersecting) return
        obs.unobserve(el)
        let ini = null
        // rede de segurança: se o rAF for estrangulado (aba em segundo plano),
        // o valor final é cravado mesmo assim
        const garantia = setTimeout(final, 1200)
        const passo = (t) => {
          if (ini === null) ini = t
          const p = Math.min((t - ini) / 800, 1)
          el.textContent = prefixo + Math.round(ate * (1 - Math.pow(1 - p, 3))) + sufixo
          if (p < 1) requestAnimationFrame(passo)
          else { clearTimeout(garantia); final() }
        }
        requestAnimationFrame(passo)
      })
    }, { threshold: 0.4 })

    obs.observe(el)
    el._obsContar = obs
  },
  unmounted(el) {
    el._obsContar?.disconnect()
  }
}
