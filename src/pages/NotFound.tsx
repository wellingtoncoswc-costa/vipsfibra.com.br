import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center text-center px-4 pt-32 pb-20 bg-brand-cream">
      <span className="font-display font-bold text-6xl text-brand-navy mb-4">404</span>
      <h1 className="font-display font-bold text-2xl text-brand-navy mb-3">Página não encontrada</h1>
      <p className="text-gray-500 max-w-md mb-8">
        A página que você procura não existe ou foi movida. Confira os links abaixo.
      </p>
      <div className="flex flex-col sm:flex-row gap-3">
        <Link to="/" className="bg-brand-navy text-white font-semibold px-7 py-3.5 rounded-full hover:bg-brand-navy-mid transition-colors">
          Ir para a Home
        </Link>
        <Link
          to="/internet-fibra"
          className="gradient-green text-white font-semibold px-7 py-3.5 rounded-full hover:opacity-90 transition-opacity"
        >
          Ver planos de internet
        </Link>
      </div>
    </section>
  )
}
