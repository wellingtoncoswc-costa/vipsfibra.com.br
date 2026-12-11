import { CONTACTS } from './contacts'
import { coverageLocations } from './coverage'
import { internetPlans, lowestInternetPrice, formatPrice } from './internetPlans'
import { mobilePlans } from './mobilePlans'

export type FaqItem = {
  question: string
  /** Resposta em texto simples. Pergunta com resposta vazia não aparece no site. */
  answer: string
}

const cities = coverageLocations.filter((l) => l.type === 'Fibra Óptica').map((l) => l.name)
const cityList = `${cities.slice(0, -1).join(', ')} e ${cities[cities.length - 1]}`
const fastest = Math.max(...internetPlans.map((p) => p.speed))
const slowest = Math.min(...internetPlans.map((p) => p.speed))
const mobileMinData = Math.min(...mobilePlans.map((p) => p.data))
const mobileMaxData = Math.max(...mobilePlans.map((p) => p.data))
const mobileMinPrice = Math.min(...mobilePlans.map((p) => p.price))

export const faq: FaqItem[] = [
  // Respostas que dependem da Vip's Fibra. Preencha e elas passam a aparecer.
  { question: 'Quanto custa a instalação?', answer: '' },
  { question: 'O plano tem fidelidade?', answer: '' },
  { question: 'Em quanto tempo a internet é instalada?', answer: '' },
  { question: "Posso levar meu número de outra operadora para o Vip's Móvel?", answer: '' },

  // Respostas tiradas do que o próprio site já mostra.
  {
    question: 'Quais são os planos de internet?',
    answer: `Temos planos de ${slowest} Mbps a ${fastest >= 1000 ? '1 Giga' : `${fastest} Mbps`}, a partir de R$ ${formatPrice(lowestInternetPrice)} por mês. Todos incluem Wi-Fi e canais de TV.`,
  },
  {
    question: 'Onde a Vip\'s Fibra atende?',
    answer: `Levamos fibra óptica a ${cityList}, e internet rural para fazendas, sítios e comunidades do extremo sul da Bahia.`,
  },
  {
    question: "A internet vem com TV?",
    answer: "Sim. Os planos de fibra incluem o Vip's TV Play, com mais de 90 canais para assistir no celular, tablet, smart TV ou navegador.",
  },
  {
    question: "Vocês têm plano de celular?",
    answer: `Sim. O Vip's Móvel tem planos de ${mobileMinData} GB a ${mobileMaxData} GB, a partir de R$ ${formatPrice(mobileMinPrice)} por mês.`,
  },
  {
    question: 'Como falo com o suporte?',
    answer: `Pelo WhatsApp, pelo ${CONTACTS.phone0800Display} ou pelo e-mail ${CONTACTS.email}.`,
  },
]

export const visibleFaq = faq.filter((item) => item.answer.trim() !== '')
