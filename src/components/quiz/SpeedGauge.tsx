import { useEffect, useState } from 'react'

const MAX_SPEED = 1000

/**
 * Velocímetro do resultado: o ponteiro e o número sobem até a velocidade do
 * plano. Com "reduzir movimento" ligado, já aparece no valor final.
 */
export default function SpeedGauge({ speed, label }: { speed: number; label: string }) {
  const target = Math.min(speed / MAX_SPEED, 1)
  const reduced = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  const [progress, setProgress] = useState(reduced ? target : 0)
  const [shown, setShown] = useState(reduced ? speed : 0)

  useEffect(() => {
    if (reduced) return
    let frame = 0
    const startAt = performance.now()
    const duration = 1400
    const tick = (now: number) => {
      const t = Math.min((now - startAt) / duration, 1)
      const eased = 1 - Math.pow(1 - t, 3)
      setProgress(target * eased)
      setShown(Math.round(speed * eased))
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [reduced, speed, target])

  const angle = -90 + 180 * progress

  return (
    <div className="relative w-56 sm:w-64 mx-auto" role="img" aria-label={`Velocidade do plano: ${label}`}>
      <svg viewBox="0 0 200 116" className="w-full" aria-hidden="true">
        <defs>
          <linearGradient id="gauge-fill" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#00D437" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#00D437" />
          </linearGradient>
        </defs>
        <path d="M20 100 A80 80 0 0 1 180 100" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="14" strokeLinecap="round" />
        <path
          d="M20 100 A80 80 0 0 1 180 100"
          fill="none"
          stroke="url(#gauge-fill)"
          strokeWidth="14"
          strokeLinecap="round"
          pathLength={100}
          strokeDasharray={`${progress * 100} 100`}
        />
        <g transform={`rotate(${angle} 100 100)`}>
          <line x1="100" y1="100" x2="100" y2="34" stroke="white" strokeWidth="4" strokeLinecap="round" />
        </g>
        <circle cx="100" cy="100" r="8" fill="white" />
        <circle cx="100" cy="100" r="3.5" fill="#00D437" />
      </svg>
      <p className="font-display font-bold text-white text-2xl -mt-1" aria-hidden="true">
        {speed >= 1000 && shown >= 1000 ? '1 Giga' : `${shown} Mbps`}
      </p>
    </div>
  )
}
