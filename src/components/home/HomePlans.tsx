import { Link } from 'react-router-dom'
import PlanCard from '../shared/PlanCard'
import QuizTeaser from '../quiz/QuizTeaser'
import { homePlans, internetPlanWaLink, lowestInternetPrice, formatPrice } from '../../data/internetPlans'

export default function HomePlans() {
  return (
    <section className="py-20 bg-brand-cream">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <span className="text-brand-green font-semibold text-sm uppercase tracking-widest">Internet Fibra</span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-brand-navy mt-2 mb-4">
            Fibra a partir de R$ {formatPrice(lowestInternetPrice)}/mês
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Wi-Fi e canais de TV em todos os planos. Escolha e assine direto pelo WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-start">
          {homePlans.map((plan, i) => (
            <PlanCard
              key={plan.name}
              name={plan.name}
              metricPrefix="até"
              metricValue={plan.speed >= 1000 ? '1G' : String(plan.speed)}
              metricUnit={plan.speed >= 1000 ? undefined : 'Mbps'}
              price={plan.price}
              features={plan.features}
              popular={plan.popular}
              color={plan.color}
              waLink={internetPlanWaLink(plan)}
              index={i}
            />
          ))}
        </div>

        <div className="mt-12">
          <QuizTeaser />
        </div>

        <div className="text-center mt-10">
          <Link
            to="/internet-fibra"
            className="inline-flex items-center gap-2 bg-brand-navy text-white font-semibold px-7 py-3.5 rounded-full hover:bg-brand-navy-mid transition-colors"
          >
            Ver todos os planos
          </Link>
          <p className="text-sm text-gray-400 mt-4">* Preços sujeitos a alteração. Consulte disponibilidade na sua área.</p>
        </div>
      </div>
    </section>
  )
}
