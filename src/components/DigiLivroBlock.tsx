import { useScrollReveal } from '../hooks/useScrollReveal'

export default function DigiLivroBlock() {
  const ref = useScrollReveal()

  return (
    <section className="py-16 bg-brand-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div
          ref={ref as React.RefObject<HTMLDivElement>}
          className="section-reveal bg-white rounded-2xl shadow-lg p-8 sm:p-10 flex flex-col sm:flex-row items-center gap-6"
        >
          <img src="/logoDigiLivro.png" alt="DigiLivro" className="h-14 w-auto shrink-0" />
          <div>
            <h3 className="font-display font-bold text-xl text-brand-navy mb-1">DigiLivro incluso</h3>
            <p className="text-gray-500 text-sm">
              Todos os planos de internet fibra da Vip's Fibra incluem acesso ao DigiLivro.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
