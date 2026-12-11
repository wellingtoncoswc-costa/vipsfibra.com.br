import { useScrollReveal } from '../hooks/useScrollReveal'
import { coverageLocations } from '../data/coverage'
import { waLink, WA_MESSAGES } from '../data/contacts'
import CoverageCheck from './CoverageCheck'

export default function Coverage() {
  const titleRef = useScrollReveal()
  const listRef = useScrollReveal()

  return (
    <section className="pt-28 pb-20 gradient-navy relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-5 pointer-events-none"
        style={{ backgroundImage: 'radial-gradient(circle, #00D437 1px, transparent 1px)', backgroundSize: '28px 28px' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div ref={titleRef as React.RefObject<HTMLDivElement>} className="section-reveal text-center mb-14">
          <span className="text-brand-green font-semibold text-sm uppercase tracking-widest">Cobertura</span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white mt-2 mb-4">Onde a Vip's Fibra chega</h2>
          <p className="text-white/60 max-w-xl mx-auto">
            Atendemos as principais cidades e comunidades do extremo sul da Bahia com fibra óptica de alta velocidade.
          </p>
        </div>

        <div className="mb-14">
          <CoverageCheck />
        </div>

        <div ref={listRef as React.RefObject<HTMLDivElement>} className="section-reveal grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {coverageLocations.map((city) => (
            <div key={city.name} className="bg-white/5 border border-white/10 rounded-xl p-4 hover:bg-white/10 transition-colors">
              <div className="flex items-center justify-between mb-2">
                <span className="font-display font-semibold text-white">{city.name}</span>
                <span className="w-2.5 h-2.5 rounded-full bg-brand-green motion-safe:animate-pulse" />
              </div>
              <span className="text-brand-green text-xs font-medium">Disponível</span>
              <p className="text-white/40 text-xs mt-0.5">{city.type}</p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <p className="text-white/60 mb-4 text-sm">Não encontrou sua cidade? Consulte disponibilidade:</p>
          <a
            href={waLink(WA_MESSAGES.cobertura)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-white text-brand-navy font-semibold px-7 py-3.5 rounded-full hover:bg-brand-cream transition-colors shadow-lg"
          >
            Verificar minha área
          </a>
        </div>
      </div>
    </section>
  )
}
