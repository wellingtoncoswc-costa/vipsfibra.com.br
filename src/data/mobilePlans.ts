import { waLink } from './contacts'

export type MobilePlan = {
  name: string
  data: number
  price: number
  popular: boolean
  color: string
}

export const mobilePlans: MobilePlan[] = [
  { name: 'SMART MÓVEL', data: 10, price: 39.99, popular: false, color: 'from-slate-600 to-slate-700' },
  { name: 'LIGHT MÓVEL', data: 15, price: 49.99, popular: false, color: 'from-blue-700 to-brand-navy-mid' },
  { name: 'PLUS MÓVEL', data: 24, price: 54.99, popular: true, color: 'from-brand-navy to-brand-navy-mid' },
  { name: 'TURBO MÓVEL', data: 30, price: 64.99, popular: false, color: 'from-brand-navy to-brand-navy-light' },
  { name: 'SPEED MÓVEL', data: 50, price: 84.99, popular: false, color: 'from-green-900 to-brand-green-deeper' },
  { name: 'MAXX MÓVEL', data: 80, price: 134.99, popular: false, color: 'from-brand-green-deeper to-brand-green-dark' },
]

export function mobilePlanWaLink(plan: MobilePlan): string {
  return waLink(
    `Olá! Quero assinar o plano ${plan.name} de ${plan.data} GB por R$${plan.price.toFixed(2).replace('.', ',')}/mês.`
  )
}
