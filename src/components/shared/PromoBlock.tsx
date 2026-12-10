import { Link } from 'react-router-dom'
import { useScrollReveal } from '../../hooks/useScrollReveal'

type PromoBlockProps = {
  eyebrow?: string
  title: string
  description?: string
  cta: { label: string; to?: string; href?: string }
  graphic: React.ReactNode
  reverse?: boolean
  tone?: 'navy' | 'light'
}

export default function PromoBlock({ eyebrow, title, description, cta, graphic, reverse, tone = 'navy' }: PromoBlockProps) {
  const ref = useScrollReveal()
  const isNavy = tone === 'navy'

  return (
    <section className={isNavy ? 'py-10 bg-white' : 'py-10 bg-brand-cream'}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div
          ref={ref as React.RefObject<HTMLDivElement>}
          className={`section-reveal rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-2 ${
            isNavy ? 'bg-gradient-to-br from-brand-navy to-brand-navy-mid' : 'bg-white shadow-xl'
          }`}
        >
          <div className={`p-8 sm:p-12 flex flex-col justify-center ${reverse ? 'lg:order-2' : ''}`}>
            {eyebrow && (
              <span className="text-brand-green font-semibold text-sm uppercase tracking-widest mb-2">{eyebrow}</span>
            )}
            <h3 className={`font-display font-bold text-2xl sm:text-3xl mb-4 ${isNavy ? 'text-white' : 'text-brand-navy'}`}>
              {title}
            </h3>
            {description && (
              <p className={`mb-6 leading-relaxed ${isNavy ? 'text-white/70' : 'text-gray-500'}`}>{description}</p>
            )}
            {cta.to ? (
              <Link
                to={cta.to}
                className="inline-flex items-center gap-2 gradient-green text-white font-semibold px-7 py-3.5 rounded-full hover:opacity-90 transition-opacity self-start"
              >
                {cta.label}
              </Link>
            ) : (
              <a
                href={cta.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 gradient-green text-white font-semibold px-7 py-3.5 rounded-full hover:opacity-90 transition-opacity self-start"
              >
                {cta.label}
              </a>
            )}
          </div>
          <div
            className={`relative min-h-64 flex items-center justify-center p-8 ${
              isNavy ? 'bg-brand-navy-mid/40' : 'bg-brand-cream'
            } ${reverse ? 'lg:order-1' : ''}`}
          >
            {graphic}
          </div>
        </div>
      </div>
    </section>
  )
}
