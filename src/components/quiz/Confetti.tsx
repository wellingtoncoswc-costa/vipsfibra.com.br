const COLORS = ['#00D437', '#7CFF9B', '#FFFFFF', '#FFD166', '#4CC9F0']
const PIECES = 26

/**
 * Chuva de confete do resultado. Só aparece quando a pessoa permite
 * movimento (as peças ficam ocultas com "reduzir movimento").
 */
export default function Confetti() {
  return (
    <div className="pointer-events-none absolute inset-x-0 -top-6 h-0" aria-hidden="true">
      {Array.from({ length: PIECES }, (_, i) => {
        const left = (i * 37) % 100
        const drift = ((i * 53) % 120) - 60
        const spin = 180 + ((i * 97) % 540)
        const delay = (i % 9) * 0.07
        const size = 6 + (i % 4) * 2
        return (
          <span
            key={i}
            className="quiz-confetti absolute top-0 rounded-sm"
            style={
              {
                left: `${left}%`,
                width: `${size}px`,
                height: `${size * 0.45}px`,
                backgroundColor: COLORS[i % COLORS.length],
                animationDelay: `${delay}s`,
                '--drift': `${drift}px`,
                '--spin': `${spin}deg`,
              } as React.CSSProperties
            }
          />
        )
      })}
    </div>
  )
}
