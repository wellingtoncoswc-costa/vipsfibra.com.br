import { useScrollReveal } from '../hooks/useScrollReveal'
import { CONTACTS, waLink, WA_MESSAGES } from '../data/contacts'
import { LINKS } from '../data/links'
import ShortcutCard from '../components/shared/ShortcutCard'
import WhatsAppIcon from '../components/shared/WhatsAppIcon'

export default function Atendimento() {
  const titleRef = useScrollReveal()
  const gridRef = useScrollReveal()

  return (
    <section className="pt-28 pb-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div ref={titleRef as React.RefObject<HTMLDivElement>} className="section-reveal text-center mb-14">
          <span className="text-brand-green font-semibold text-sm uppercase tracking-widest">Atendimento</span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-brand-navy mt-2 mb-4">Estamos aqui para ajudar você</h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Fale com a gente pelo canal que preferir, ou resolva o que precisa direto pelos nossos acessos rápidos.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          <a
            href={waLink(WA_MESSAGES.atendimento)}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-brand-cream rounded-2xl p-6 flex flex-col items-center text-center gap-3 hover:-translate-y-1 transition-transform"
          >
            <WhatsAppIcon className="w-8 h-8 text-brand-green" />
            <div>
              <p className="font-display font-semibold text-brand-navy">WhatsApp</p>
              <p className="text-gray-500 text-sm">(73) 98229-7576</p>
            </div>
          </a>
          <a
            href={`tel:${CONTACTS.phone0800}`}
            className="bg-brand-cream rounded-2xl p-6 flex flex-col items-center text-center gap-3 hover:-translate-y-1 transition-transform"
          >
            <svg className="w-8 h-8 text-brand-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            <div>
              <p className="font-display font-semibold text-brand-navy">0800</p>
              <p className="text-gray-500 text-sm">{CONTACTS.phone0800Display}</p>
            </div>
          </a>
          <a
            href={`mailto:${CONTACTS.email}`}
            className="bg-brand-cream rounded-2xl p-6 flex flex-col items-center text-center gap-3 hover:-translate-y-1 transition-transform"
          >
            <svg className="w-8 h-8 text-brand-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            <div>
              <p className="font-display font-semibold text-brand-navy">E-mail</p>
              <p className="text-gray-500 text-sm">{CONTACTS.email}</p>
            </div>
          </a>
          <div className="bg-brand-cream rounded-2xl p-6 flex flex-col items-center text-center gap-3">
            <svg className="w-8 h-8 text-brand-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <div>
              <p className="font-display font-semibold text-brand-navy">Visite-nos</p>
              <p className="text-gray-500 text-sm">{CONTACTS.address.street}, {CONTACTS.address.district}</p>
            </div>
          </div>
        </div>

        <h3 className="font-display font-bold text-2xl text-brand-navy text-center mb-8">Acesso rápido</h3>
        <div ref={gridRef as React.RefObject<HTMLDivElement>} className="section-reveal grid grid-cols-2 gap-4 max-w-2xl mx-auto">
          <ShortcutCard
            icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
            title="Central do Assinante"
            subtitle="2ª via e mais"
            href={LINKS.sgpCentral}
          />
          <ShortcutCard
            icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>}
            title="Teste de Velocidade"
            subtitle="Veja sua conexão"
            href={LINKS.speedtest}
          />
          <ShortcutCard
            icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>}
            title="Vip's TV Play"
            subtitle="Assista agora"
            href={LINKS.tvPlayWeb}
          />
          <ShortcutCard
            icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>}
            title="Portal do Colaborador"
            subtitle="Acesso interno"
            href={LINKS.colaborador}
          />
        </div>
      </div>
    </section>
  )
}
