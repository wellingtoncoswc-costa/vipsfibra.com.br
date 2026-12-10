import Hero from '../components/Hero'
import Plans from '../components/Plans'
import WhyVips from '../components/WhyVips'
import PromoBlock from '../components/shared/PromoBlock'
import FiberGraphic from '../components/shared/FiberGraphic'

export default function InternetFibra() {
  return (
    <>
      <Hero />
      <Plans />
      <WhyVips />
      <PromoBlock
        title="TV e apps inclusos no seu plano"
        description="Mais de 90 canais de TV ao vivo e +40 apps e serviços — streaming, música, segurança e muito mais, sem custo extra."
        cta={{ label: 'Conhecer o Vips Mais', to: '/vips-mais' }}
        graphic={<FiberGraphic />}
      />
    </>
  )
}
