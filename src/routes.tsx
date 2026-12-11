import type { ComponentType } from 'react'
import Home from './pages/Home'
import InternetFibra from './pages/InternetFibra'
import Movel from './pages/Movel'
import VipsMais from './pages/VipsMais'
import InternetRural from './pages/InternetRural'
import Cobertura from './pages/Cobertura'
import Atendimento from './pages/Atendimento'
import QualPlano from './pages/QualPlano'

export type RouteMeta = {
  path: string
  title: string
  description: string
  Component: ComponentType
}

export const routes: RouteMeta[] = [
  {
    path: '/',
    title: "Vip's Fibra — A Internet da Sua Confiança",
    description: "Vip's Fibra: internet fibra óptica e planos de celular no extremo sul da Bahia. Conheça nossos produtos.",
    Component: Home,
  },
  {
    path: '/internet-fibra',
    title: "Internet Fibra Óptica — Vip's Fibra",
    description: "Planos de internet fibra óptica da Vip's Fibra: velocidades de 150 Mbps a 1 Giga, Wi-Fi, TV e DigiLivro inclusos. Assine já.",
    Component: InternetFibra,
  },
  {
    path: '/movel',
    title: "Planos de Celular — Vip's Móvel",
    description: "Conheça os planos de celular da Vip's Móvel: franquias de 10 GB a 80 GB a partir de R$ 39,99/mês.",
    Component: Movel,
  },
  {
    path: '/qual-plano',
    title: "Qual plano é o seu? Quiz — Vip's Fibra",
    description: "Responda 5 perguntas rápidas e descubra o plano de internet fibra da Vip's Fibra ideal para a sua casa.",
    Component: QualPlano,
  },
  {
    path: '/vips-mais',
    title: "Vips Mais: TV Play, Apps e DigiLivro — Vip's Fibra",
    description: "Vip's TV Play com 90+ canais, +40 apps inclusos na plataforma PlayHub e DigiLivro. Tudo incluso no seu plano Vip's Fibra.",
    Component: VipsMais,
  },
  {
    path: '/internet-rural',
    title: "Internet Rural — Vip's Fibra",
    description: "Internet rural da Vip's Fibra: tecnologia wireless ponto-a-ponto para fazendas, sítios e comunidades do extremo sul da Bahia.",
    Component: InternetRural,
  },
  {
    path: '/cobertura',
    title: "Cobertura — Vip's Fibra",
    description: "Veja as cidades e localidades com cobertura da Vip's Fibra: Itabela, Barra Velha, Caraíva e mais.",
    Component: Cobertura,
  },
  {
    path: '/atendimento',
    title: "Atendimento — Vip's Fibra",
    description: "Fale com a Vip's Fibra pelo WhatsApp, 0800, e-mail ou visite-nos. Acesse a Central do Assinante, teste de velocidade e TV Play.",
    Component: Atendimento,
  },
]
