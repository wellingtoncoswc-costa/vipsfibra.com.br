import { testimonials } from '../../data/testimonials'

export default function Testimonials() {
  if (testimonials.length === 0) return null

  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <h2 className="font-display font-bold text-2xl sm:text-3xl text-brand-navy text-center mb-10">
          Quem é Vip's recomenda
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((t) => (
            <figure key={`${t.name}-${t.city}`} className="bg-brand-cream rounded-2xl p-6 flex flex-col">
              <svg className="w-8 h-8 text-brand-green mb-3" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M9.983 3v7.391C9.983 16.095 6.252 19.961 1 21l-.995-2.151C2.437 17.932 4 15.211 4 13H0V3h9.983zM24 3v7.391c0 5.704-3.748 9.571-9 10.609l-.996-2.151C16.437 17.932 18 15.211 18 13h-3.983V3H24z" />
              </svg>
              <blockquote className="text-gray-700 leading-relaxed flex-1">{t.quote}</blockquote>
              <figcaption className="mt-4 text-sm">
                <span className="font-semibold text-brand-navy">{t.name}</span>
                <span className="text-gray-500"> · {t.city}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
