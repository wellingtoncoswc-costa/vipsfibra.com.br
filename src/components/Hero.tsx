import { waLink, WA_MESSAGES } from '../data/contacts'
import WhatsAppIcon from './shared/WhatsAppIcon'

export default function Hero() {
  return (
    <section className="gradient-hero min-h-screen flex flex-col justify-center relative overflow-hidden">
      {/* Background decoration — abstract fiber wave */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <svg
          className="absolute right-0 top-1/4 w-[60vw] max-w-2xl opacity-10"
          viewBox="0 0 600 400"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M0 200 Q150 50 300 200 T600 200" stroke="#00D437" strokeWidth="2" fill="none" />
          <path d="M0 220 Q150 70 300 220 T600 220" stroke="#00D437" strokeWidth="1.5" fill="none" />
          <path d="M0 240 Q150 90 300 240 T600 240" stroke="#00D437" strokeWidth="1" fill="none" />
          <path d="M0 180 Q150 30 300 180 T600 180" stroke="#2A4E9A" strokeWidth="2" fill="none" />
          <path d="M0 160 Q150 10 300 160 T600 160" stroke="#2A4E9A" strokeWidth="1.5" fill="none" />
          <circle cx="300" cy="200" r="80" stroke="#00D437" strokeWidth="0.5" fill="none" opacity="0.5" />
          <circle cx="300" cy="200" r="140" stroke="#00D437" strokeWidth="0.5" fill="none" opacity="0.3" />
          <circle cx="300" cy="200" r="200" stroke="#00D437" strokeWidth="0.5" fill="none" opacity="0.2" />
        </svg>

        {/* Dot grid */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: 'radial-gradient(circle, #00D437 1px, transparent 1px)',
            backgroundSize: '32px 32px',
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-28 pb-16 relative z-10">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-brand-green/10 border border-brand-green/30 rounded-full px-4 py-1.5 mb-6">
            <span className="w-2 h-2 rounded-full bg-brand-green animate-pulse" />
            <span className="text-brand-green text-sm font-medium">Fibra Óptica 100%</span>
          </div>

          <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-white leading-tight mb-6">
            A internet que o{' '}
            <span className="text-gradient-green">extremo sul baiano</span>{' '}
            merecia
          </h1>

          <p className="text-white/70 text-lg sm:text-xl mb-8 max-w-xl leading-relaxed">
            Velocidade real, estabilidade de verdade. De Itabela à Caraíva, levamos fibra óptica onde você está.
          </p>

          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href="#planos"
              className="gradient-green text-white font-semibold px-8 py-4 rounded-full text-center text-lg shadow-xl shadow-brand-green/30 hover:opacity-90 transition-opacity"
            >
              Ver Planos
            </a>
            <a
              href={waLink(WA_MESSAGES.conhecerPlanos)}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-white/30 text-white font-semibold px-8 py-4 rounded-full text-center text-lg hover:bg-white/10 transition-colors flex items-center justify-center gap-2"
            >
              <WhatsAppIcon className="w-5 h-5" />
              Falar no WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* Bottom wave divider */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <path d="M0 80L1440 80L1440 20C1200 60 960 0 720 20C480 40 240 0 0 20L0 80Z" fill="white" />
        </svg>
      </div>
    </section>
  )
}
