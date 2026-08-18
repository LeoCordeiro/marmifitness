/**
 * Validação de CNPJ — é o filtro explícito de que a MarmiFitness só atende PJ.
 * Checa os dois dígitos verificadores: um "só tem 14 números" deixaria passar
 * 00000000000000 e qualquer sequência inventada.
 */

export function apenasDigitos(valor) {
  return String(valor ?? '').replace(/\D/g, '')
}

export function formatarCnpj(valor) {
  const d = apenasDigitos(valor).slice(0, 14)
  if (d.length <= 2) return d
  if (d.length <= 5) return `${d.slice(0, 2)}.${d.slice(2)}`
  if (d.length <= 8) return `${d.slice(0, 2)}.${d.slice(2, 5)}.${d.slice(5)}`
  if (d.length <= 12) return `${d.slice(0, 2)}.${d.slice(2, 5)}.${d.slice(5, 8)}/${d.slice(8)}`
  return `${d.slice(0, 2)}.${d.slice(2, 5)}.${d.slice(5, 8)}/${d.slice(8, 12)}-${d.slice(12)}`
}

function digito(base, pesos) {
  const soma = base.reduce((acc, n, i) => acc + n * pesos[i], 0)
  const resto = soma % 11
  return resto < 2 ? 0 : 11 - resto
}

export function cnpjValido(valor) {
  const d = apenasDigitos(valor)
  if (d.length !== 14) return false
  if (/^(\d)\1{13}$/.test(d)) return false // 00000000000000 e afins

  const nums = d.split('').map(Number)
  const dv1 = digito(nums.slice(0, 12), [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2])
  const dv2 = digito(nums.slice(0, 13), [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2])
  return dv1 === nums[12] && dv2 === nums[13]
}

export function formatarTelefone(valor) {
  const d = apenasDigitos(valor).slice(0, 11)
  if (d.length <= 2) return d
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`
}

export function telefoneValido(valor) {
  const d = apenasDigitos(valor)
  return d.length === 10 || d.length === 11
}
