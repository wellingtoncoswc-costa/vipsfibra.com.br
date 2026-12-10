import { useScrollReveal } from '../../hooks/useScrollReveal'
import CheckIcon from './CheckIcon'
import WhatsAppIcon from './WhatsAppIcon'

type PlanCardProps = {
  name: string
  metricPrefix?: string
  metricValue: string
  metricUnit?: string
  price: number
  features?: string[]
  showDigiLivro?: boolean
  popular: boolean
  color: string
  waLink: string
  index: number
}

export default function PlanCard({
  name,
  metricPrefix,
  metricValue,
  metricUnit,
  price,
  features,
  showDigiLivro,
  popular,
  color,
  waLink,
  index,
}: PlanCardProps) {
  const ref = useScrollReveal()

  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      className={`section-reveal section-reveal-delay-${Math.min(index + 1, 4)} relative`}
    >
      {popular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
          <span className="gradient-green text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-lg shadow-brand-green/40 whitespace-nowrap">
            ⚡ Mais Popular
          </span>
        </div>
      )}

      <div
        className={`rounded-2xl overflow-hidden card-hover h-full flex flex-col ${
          popular ? 'ring-2 ring-brand-green shadow-xl shadow-brand-green/20' : 'shadow-lg'
        }`}
      >
        <div className={`bg-gradient-to-br ${color} p-6 text-white`}>
          <div className="mb-3">
            <span className="font-display font-bold text-lg tracking-wide">{name}</span>
          </div>
          <div className="flex items-end gap-1 mb-1">
            {metricPrefix && <span className="text-white/60 text-sm">{metricPrefix}</span>}
            <span className="font-display font-bold text-5xl leading-none">{metricValue}</span>
            {metricUnit && <span className="text-white/70 text-sm mb-1">{metricUnit}</span>}
          </div>
        </div>

        <div className="bg-white flex-1 p-6 flex flex-col">
          <div className="flex items-baseline gap-1 mb-4">
            <span className="text-brand-navy font-display text-sm font-semibold">R$</span>
            <span className="font-display font-bold text-3xl text-brand-navy">
              {price.toFixed(2).replace('.', ',')}
            </span>
            <span className="text-brand-navy/50 text-sm">/mês</span>
          </div>

          {showDigiLivro && (
            <div className="flex items-center gap-2 mb-4 pb-3 border-b border-gray-100">
              <span className="text-gray-400 text-xs">Inclui:</span>
              <img src="/logoDigiLivro.png" alt="DigiLivro" className="h-6 w-auto" />
            </div>
          )}

          {features && features.length > 0 && (
            <ul className="space-y-2.5 mb-6 flex-1">
              {features.map((f) => (
                <li key={f} className="flex items-center gap-2.5 text-sm text-gray-600">
                  <CheckIcon />
                  {f}
                </li>
              ))}
            </ul>
          )}

          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className={`w-full py-3 rounded-xl font-semibold text-sm text-center transition-all flex items-center justify-center gap-2 mt-auto ${
              popular
                ? 'gradient-green text-white shadow-lg shadow-brand-green/30 hover:opacity-90'
                : 'bg-brand-navy text-white hover:bg-brand-navy-mid'
            }`}
          >
            <WhatsAppIcon />
            Assine Já
          </a>
        </div>
      </div>
    </div>
  )
}
