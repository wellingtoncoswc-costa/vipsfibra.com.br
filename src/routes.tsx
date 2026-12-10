import type { ComponentType } from 'react'
import Home from './pages/Home'
import InternetFibra from './pages/InternetFibra'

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
]
