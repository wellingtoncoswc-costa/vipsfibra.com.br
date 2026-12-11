import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { quizQuestions, recommendPlan, quizReasons, quizWaLink } from '../../data/planQuiz'
import { formatPrice } from '../../data/internetPlans'
import CheckIcon from '../shared/CheckIcon'
import WhatsAppIcon from '../shared/WhatsAppIcon'
import SpeedGauge from './SpeedGauge'
import Confetti from './Confetti'

type Step = 'intro' | number | 'result'

/** XP de cada resposta: toda resposta vale pontos, e as de uso maior valem mais. */
function xpFor(points: number) {
  return 20 + points * 10
}

function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
}

export default function PlanQuiz() {
  const [step, setStep] = useState<Step>('intro')
  const [answers, setAnswers] = useState<number[]>([])
  const [selected, setSelected] = useState<number | null>(null)
  const [xp, setXp] = useState(0)
  const [gain, setGain] = useState<{ value: number; key: number } | null>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const timer = useRef<number | undefined>(undefined)
  const gainCount = useRef(0)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  useEffect(() => {
    if (step !== 'intro') headingRef.current?.focus()
  }, [step])

  const total = quizQuestions.length

  function start() {
    setAnswers([])
    setXp(0)
    setGain(null)
    setSelected(null)
    setStep(0)
  }

  function choose(qIndex: number, optionIndex: number) {
    if (selected !== null) return
    const points = quizQuestions[qIndex].options[optionIndex].points
    const value = xpFor(points)
    setSelected(optionIndex)
    setXp((x) => x + value)
    gainCount.current += 1
    setGain({ value, key: gainCount.current })
    const next = [...answers.slice(0, qIndex), optionIndex]
    timer.current = window.setTimeout(
      () => {
        setAnswers(next)
        setSelected(null)
        setStep(qIndex + 1 < total ? qIndex + 1 : 'result')
      },
      prefersReducedMotion() ? 0 : 420
    )
  }

  function back(qIndex: number) {
    if (qIndex === 0) return setStep('intro')
    const removed = answers[qIndex - 1]
    if (removed !== undefined) setXp((x) => x - xpFor(quizQuestions[qIndex - 1].options[removed].points))
    setAnswers(answers.slice(0, qIndex - 1))
    setGain(null)
    setStep(qIndex - 1)
  }

  return (
    <div className="relative w-full max-w-2xl mx-auto">
      <div className="relative bg-white/[0.06] backdrop-blur-md border border-white/15 rounded-3xl p-6 sm:p-10 shadow-2xl shadow-black/30 overflow-hidden">
        {step === 'intro' && <Intro onStart={start} />}

        {typeof step === 'number' && (
          <div key={step} className="quiz-step-in">
            <div className="flex items-center justify-between gap-4 mb-3 text-sm">
              <span className="font-semibold text-brand-green">
                Fase {step + 1} de {total}
              </span>
              <span className="relative inline-flex items-center gap-1.5 bg-brand-green/15 text-brand-green font-bold rounded-full px-3 py-1">
                <span aria-hidden="true">⚡</span>
                <span>{xp} XP</span>
                {gain && (
                  <span key={gain.key} className="quiz-xp-float absolute -top-5 right-1 text-brand-green font-bold text-xs" aria-hidden="true">
                    +{gain.value}
                  </span>
                )}
              </span>
            </div>
            <div
              className="h-2.5 rounded-full bg-white/10 overflow-hidden mb-8"
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={total}
              aria-valuenow={step}
              aria-label="Progresso do quiz"
            >
              <div
                className="h-full gradient-green rounded-full motion-safe:transition-[width] motion-safe:duration-500"
                style={{ width: `${(Math.max(step, answers.length) / total) * 100}%` }}
              />
            </div>

            <h2 ref={headingRef} tabIndex={-1} className="font-display font-bold text-2xl sm:text-3xl text-white mb-6 outline-none">
              {quizQuestions[step].title}
            </h2>

            <div className="grid gap-3">
              {quizQuestions[step].options.map((option, i) => {
                const isSelected = selected === i
                const wasChosen = selected === null && answers[step] === i
                return (
                  <button
                    key={option.label}
                    type="button"
                    onClick={() => choose(step, i)}
                    disabled={selected !== null && !isSelected}
                    className={`quiz-pop group flex items-center gap-4 text-left rounded-2xl border px-5 py-4 transition-colors motion-safe:transition-transform motion-safe:hover:-translate-y-0.5 ${
                      isSelected
                        ? 'quiz-picked bg-brand-green text-brand-navy border-brand-green'
                        : wasChosen
                          ? 'bg-white/15 text-white border-brand-green/60'
                          : 'bg-white/5 text-white border-white/15 hover:bg-white/10 hover:border-brand-green/60'
                    } disabled:opacity-50`}
                    style={{ animationDelay: `${0.08 * i + 0.1}s` }}
                  >
                    <span className="text-3xl leading-none shrink-0" aria-hidden="true">
                      {option.emoji}
                    </span>
                    <span className="font-semibold text-base sm:text-lg">{option.label}</span>
                  </button>
                )
              })}
            </div>

            <button
              type="button"
              onClick={() => back(step)}
              disabled={selected !== null}
              className="mt-6 text-white/60 hover:text-white text-sm font-medium inline-flex items-center gap-1.5 disabled:opacity-40"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Voltar
            </button>
          </div>
        )}

        {step === 'result' && <Result answers={answers} xp={xp} onRestart={start} headingRef={headingRef} />}
      </div>
    </div>
  )
}

function Intro({ onStart }: { onStart: () => void }) {
  return (
    <div className="quiz-step-in text-center">
      <div className="flex justify-center gap-3 mb-6 text-4xl" aria-hidden="true">
        {['🍿', '🎮', '💼', '📺'].map((e, i) => (
          <span key={e} className="quiz-bob inline-block" style={{ animationDelay: `${i * 0.25}s` }}>
            {e}
          </span>
        ))}
      </div>
      <span className="text-brand-green font-semibold text-sm uppercase tracking-widest">Quiz Vip's</span>
      <h2 className="font-display font-bold text-3xl sm:text-4xl text-white mt-2 mb-4">Qual plano é o seu?</h2>
      <p className="text-white/70 max-w-md mx-auto mb-8">
        Responda {quizQuestions.length} perguntas rápidas, junte XP e descubra a velocidade certa para a sua casa. Leva menos de
        um minuto.
      </p>
      <button
        type="button"
        onClick={onStart}
        className="quiz-cta gradient-green text-brand-navy font-bold text-lg px-10 py-4 rounded-full shadow-lg shadow-brand-green/30 motion-safe:hover:scale-105 motion-safe:transition-transform"
      >
        Começar o quiz
      </button>
    </div>
  )
}

function Result({
  answers,
  xp,
  onRestart,
  headingRef,
}: {
  answers: number[]
  xp: number
  onRestart: () => void
  headingRef: React.RefObject<HTMLHeadingElement | null>
}) {
  const plan = recommendPlan(answers)
  const reasons = quizReasons(answers).slice(0, 3)
  const speedLabel = plan.speed >= 1000 ? '1 Giga' : `${plan.speed} Mbps`

  return (
    <div className="quiz-result-in text-center relative">
      <Confetti />
      <span className="inline-flex items-center gap-2 bg-brand-green/15 text-brand-green font-bold rounded-full px-4 py-1.5 text-sm mb-4">
        <span aria-hidden="true">🏆</span> Quiz completo · {xp} XP
      </span>
      <p className="text-white/70 mb-1">Seu plano ideal é o</p>
      <h2 ref={headingRef} tabIndex={-1} className="font-display font-bold text-5xl sm:text-6xl text-white mb-2 outline-none">
        {plan.name}
      </h2>
      <SpeedGauge speed={plan.speed} label={speedLabel} />
      <p className="font-display text-white mt-2 mb-6">
        <span className="text-sm align-top">R$</span>
        <span className="text-4xl font-bold">{formatPrice(plan.price)}</span>
        <span className="text-white/60">/mês</span>
      </p>

      {reasons.length > 0 && (
        <div className="bg-white/5 border border-white/10 rounded-2xl p-5 text-left mb-6">
          <p className="text-white font-semibold mb-3">Por que esse plano combina com você</p>
          <ul className="space-y-2">
            {reasons.map((r) => (
              <li key={r} className="flex items-center gap-2.5 text-white/80 text-sm">
                <CheckIcon />
                {r}
              </li>
            ))}
          </ul>
        </div>
      )}

      <ul className="flex flex-wrap justify-center gap-2 mb-8">
        {plan.features.map((f) => (
          <li key={f} className="bg-white/10 text-white/80 text-xs px-3 py-1.5 rounded-full">
            {f}
          </li>
        ))}
      </ul>

      <a
        href={quizWaLink(plan)}
        target="_blank"
        rel="noopener noreferrer"
        className="quiz-cta inline-flex items-center justify-center gap-2 w-full sm:w-auto bg-[#25D366] text-white font-bold text-lg px-10 py-4 rounded-full shadow-lg shadow-black/20 motion-safe:hover:scale-105 motion-safe:transition-transform"
      >
        <WhatsAppIcon className="w-6 h-6" />
        Quero o {plan.name}
      </a>

      <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 mt-6 text-sm">
        <button type="button" onClick={onRestart} className="text-white/70 hover:text-white font-medium underline underline-offset-4">
          Refazer o quiz
        </button>
        <Link to="/internet-fibra" className="text-white/70 hover:text-white font-medium underline underline-offset-4">
          Ver todos os planos
        </Link>
      </div>
    </div>
  )
}
