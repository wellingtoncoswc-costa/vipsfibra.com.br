import { waLink } from './contacts'

export type InternetPlan = {
  name: string
  speed: number
  price: number
  features: string[]
  popular: boolean
  color: string
}

export const internetPlans: InternetPlan[] = [
  {
    name: 'SMART',
    speed: 150,
    price: 69.9,
    features: ['150 Mbps de velocidade', 'Wi-Fi incluso', '90 canais de TV', 'Atendimento humanizado'],
    popular: false,
    color: 'from-slate-600 to-slate-700',
  },
  {
    name: 'LIGHT',
    speed: 400,
    price: 89.9,
    features: ['400 Mbps de velocidade', 'Wi-Fi 5 incluso', '90 canais de TV', 'Atendimento humanizado'],
    popular: false,
    color: 'from-blue-700 to-brand-navy-mid',
  },
  {
    name: 'PLUS',
    speed: 500,
    price: 99.9,
    features: ['500 Mbps de velocidade', 'Wi-Fi 5 incluso', '90 canais de TV', 'Atendimento humanizado'],
    popular: true,
    color: 'from-brand-navy to-brand-navy-mid',
  },
  {
    name: 'FLASH',
    speed: 600,
    price: 109.9,
    features: ['600 Mbps de velocidade', 'Wi-Fi 6 incluso', '90 canais de TV', 'Suporte prioritário'],
    popular: false,
    color: 'from-brand-navy to-brand-navy-light',
  },
  {
    name: 'TURBO',
    speed: 800,
    price: 119.9,
    features: ['800 Mbps de velocidade', 'Wi-Fi 6 incluso', '90 canais de TV', 'Suporte prioritário'],
    popular: false,
    color: 'from-green-900 to-brand-green-deeper',
  },
  {
    name: 'GIGA',
    speed: 1000,
    price: 169.9,
    features: ['Velocidade Giga', 'Wi-Fi 6 Pro incluso', '90 canais de TV', 'Suporte VIP'],
    popular: false,
    color: 'from-brand-green-deeper to-brand-green-dark',
  },
]

/**
 * Planos mostrados na página inicial, na ordem em que aparecem.
 * O do meio deve ser o marcado como `popular`, que ganha destaque.
 * Para trocar, use os nomes exatamente como estão acima.
 * Regra do Wellington: o plano de R$ 69,90 não aparece na home.
 */
export const homePlanNames = ['LIGHT', 'PLUS', 'GIGA']

export const homePlans: InternetPlan[] = homePlanNames
  .map((name) => internetPlans.find((p) => p.name === name))
  .filter((p): p is InternetPlan => Boolean(p))

/** Menor preço entre os planos da home, usado no título da seção. */
export const homeStartingPrice = Math.min(...homePlans.map((p) => p.price))

export function formatPrice(price: number): string {
  return price.toFixed(2).replace('.', ',')
}

export function internetPlanWaLink(plan: InternetPlan): string {
  const speedLabel = plan.speed >= 1000 ? '1 Giga' : `${plan.speed} Mbps`
  return waLink(
    `Olá! Quero assinar o plano ${plan.name} de ${speedLabel} por R$${plan.price.toFixed(2).replace('.', ',')}/mês.`
  )
}
