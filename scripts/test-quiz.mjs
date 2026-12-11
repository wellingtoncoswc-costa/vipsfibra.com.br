// Testa o quiz de planos em todas as combinações de respostas.
// Regra principal: o quiz nunca indica o plano de R$ 69,90.
import { createServer } from 'vite'

const server = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error', optimizeDeps: { noDiscovery: true, include: [] } })
let failed = 0
const check = (ok, msg) => {
  if (!ok) {
    failed++
    console.error('FALHOU:', msg)
  }
}
const is6990 = (plan) => Math.abs(plan.price - 69.9) < 0.001

try {
  const { quizQuestions, recommendPlan } = await server.ssrLoadModule('/src/data/planQuiz.ts')
  const { internetPlans } = await server.ssrLoadModule('/src/data/internetPlans.ts')

  const counts = {}
  let combos = 0
  const walk = (prefix) => {
    if (prefix.length === quizQuestions.length) {
      combos++
      const plan = recommendPlan(prefix)
      check(Boolean(plan), `sem plano para [${prefix}]`)
      if (!plan) return
      check(!is6990(plan), `indicou R$ 69,90 (${plan.name}) para [${prefix}]`)
      counts[plan.name] = (counts[plan.name] ?? 0) + 1
      return
    }
    quizQuestions[prefix.length].options.forEach((_, i) => walk([...prefix, i]))
  }
  walk([])

  // As menores respostas levam ao plano mais lento permitido, e as maiores ao mais rápido.
  const allowed = internetPlans.filter((p) => !is6990(p)).sort((a, b) => a.speed - b.speed)
  check(recommendPlan(quizQuestions.map(() => 0)).name === allowed[0].name, 'menores respostas não levam ao menor plano permitido')
  const maxAnswers = quizQuestions.map((q) => q.options.reduce((best, o, i, arr) => (o.points > arr[best].points ? i : best), 0))
  check(recommendPlan(maxAnswers).name === allowed[allowed.length - 1].name, 'maiores respostas não levam ao maior plano')

  // Entradas fora do esperado também nunca levam ao plano de R$ 69,90.
  for (const weird of [[], [99, 99], [-1, -1, -1, -1, -1], [0]]) {
    const plan = recommendPlan(weird)
    check(plan && !is6990(plan), `entrada estranha [${weird}]`)
  }

  console.log(`${combos} combinações testadas:`, counts)
} finally {
  await server.close()
}

if (failed) {
  console.error(`${failed} falha(s)`)
  process.exit(1)
}
console.log('Quiz OK: nenhum resultado indica o plano de R$ 69,90.')
