import type { ComponentType } from 'react'
import Home from './pages/Home'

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
]
