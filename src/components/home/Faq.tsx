import { visibleFaq } from '../../data/faq'

export default function Faq() {
  if (visibleFaq.length === 0) return null

  return (
    <section className="py-20 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <h2 className="font-display font-bold text-2xl sm:text-3xl text-brand-navy text-center mb-10">Perguntas frequentes</h2>
        <div className="space-y-3">
          {visibleFaq.map((item) => (
            <details key={item.question} className="group bg-brand-cream rounded-2xl px-6 py-4">
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-display font-semibold text-brand-navy [&::-webkit-details-marker]:hidden">
                {item.question}
                <svg
                  className="w-5 h-5 shrink-0 text-brand-green motion-safe:transition-transform group-open:rotate-45"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v14M5 12h14" />
                </svg>
              </summary>
              <p className="text-gray-600 leading-relaxed mt-3">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
