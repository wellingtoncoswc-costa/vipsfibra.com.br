import { internetPlans, formatPrice } from './internetPlans'
import type { InternetPlan } from './internetPlans'
import { waLink } from './contacts'

/**
 * Regra do Wellington: o quiz nunca indica o plano de R$ 69,90.
 * Qualquer plano com esse preço fica de fora, mesmo que mude de nome.
 * O teste `npm run test:quiz` confere todas as combinações de respostas.
 */
export const QUIZ_BLOCKED_PRICE = 69.9

export type QuizOption = {
  label: string
  emoji: string
  points: number
  /** Frase que aparece no resultado explicando a escolha. */
  reason?: string
}

export type QuizQuestion = {
  id: string
  title: string
  options: QuizOption[]
}

export const quizQuestions: QuizQuestion[] = [
  {
    id: 'pessoas',
    title: 'Quantas pessoas usam a internet na sua casa?',
    options: [
      { label: '1 ou 2', emoji: '🙂', points: 0 },
      { label: '3 ou 4', emoji: '👨‍👩‍👧', points: 2, reason: 'Família conectada ao mesmo tempo' },
      { label: '5 ou mais', emoji: '🏠', points: 4, reason: 'Casa cheia, todo mundo online' },
    ],
  },
  {
    id: 'streaming',
    title: 'Como é o streaming por aí?',
    options: [
      { label: 'Redes sociais e um filme de vez em quando', emoji: '📱', points: 0 },
      { label: 'Séries e filmes todo dia', emoji: '🍿', points: 2, reason: 'Streaming todo dia sem travar' },
      { label: 'Várias telas ao mesmo tempo, em 4K', emoji: '📺', points: 4, reason: 'Várias telas em 4K ao mesmo tempo' },
    ],
  },
  {
    id: 'trabalho',
    title: 'Alguém trabalha ou estuda pela internet?',
    options: [
      { label: 'Não', emoji: '😎', points: 0 },
      { label: 'Às vezes', emoji: '📚', points: 1, reason: 'Aulas e trabalho online' },
      { label: 'Todo dia, com videochamadas', emoji: '💼', points: 3, reason: 'Videochamadas estáveis no home office' },
    ],
  },
  {
    id: 'jogos',
    title: 'E os jogos online?',
    options: [
      { label: 'Não jogo', emoji: '🚫', points: 0 },
      { label: 'De vez em quando', emoji: '🎮', points: 1, reason: 'Partidas online sem atraso' },
      { label: 'Jogo sério, com downloads grandes', emoji: '🏆', points: 3, reason: 'Ping baixo e downloads rápidos' },
    ],
  },
  {
    id: 'aparelhos',
    title: 'Quantos aparelhos ficam conectados?',
    options: [
      { label: 'Até 5', emoji: '🔌', points: 0 },
      { label: 'De 6 a 10', emoji: '📡', points: 2, reason: 'Muitos aparelhos no Wi-Fi' },
      { label: 'Mais de 10, com câmeras e casa inteligente', emoji: '🛰️', points: 4, reason: 'Câmeras e casa inteligente sempre ligadas' },
    ],
  },
]

export const MAX_QUIZ_SCORE = quizQuestions.reduce((sum, q) => sum + Math.max(...q.options.map((o) => o.points)), 0)

/** Planos que o quiz pode indicar, do mais lento ao mais rápido. */
export const quizPlans: InternetPlan[] = internetPlans
  .filter((p) => Math.abs(p.price - QUIZ_BLOCKED_PRICE) > 0.001)
  .sort((a, b) => a.speed - b.speed)

/** answers[i] é o índice da opção escolhida na pergunta i. */
export function quizScore(answers: number[]): number {
  return answers.reduce((sum, choice, i) => sum + (quizQuestions[i]?.options[choice]?.points ?? 0), 0)
}

export function recommendPlan(answers: number[]): InternetPlan {
  const score = Math.min(Math.max(quizScore(answers), 0), MAX_QUIZ_SCORE)
  const index = Math.min(Math.floor((score / (MAX_QUIZ_SCORE + 1)) * quizPlans.length), quizPlans.length - 1)
  return quizPlans[index]
}

export function quizReasons(answers: number[]): string[] {
  return answers
    .map((choice, i) => quizQuestions[i]?.options[choice]?.reason)
    .filter((r): r is string => Boolean(r))
}

export function quizWaLink(plan: InternetPlan): string {
  const speed = plan.speed >= 1000 ? '1 Giga' : `${plan.speed} Mbps`
  return waLink(
    `Olá! Fiz o quiz no site e meu plano ideal é o ${plan.name} de ${speed} por R$${formatPrice(plan.price)}/mês. Quero assinar!`
  )
}
